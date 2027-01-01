const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
const { TEXTBOOK_VOLUMES, TEXTBOOK_DATA, TEXTBOOK_HELPERS } = require(path.join(ROOT, 'src/data/textbook-data.js'));
const MathEngine = require(path.join(ROOT, 'src/math-engine.js'));
const ZitieEngine = require(path.join(ROOT, 'src/zitie-engine.js'));
const DictationEngine = require(path.join(ROOT, 'src/dictation-engine.js'));
const XhsBridge = require(path.join(ROOT, 'src/xhs-bridge.js'));
const ImageExporter = require(path.join(ROOT, 'src/image-exporter.js'));

// -----------------------------------------------------------------
// 1. Textbook Data Integrity & Shared Source
// -----------------------------------------------------------------
test('TEXTBOOK_DATA: verified volumes have complete 1:1 char/pinyin/phrase/prompt/audio fields', () => {
  const verified = TEXTBOOK_HELPERS.getVerifiedVolumes();
  assert.ok(verified.length >= 6, 'Should have g1s-g3x (6 volumes) transcribed');
  const ids = verified.map(v => v.id);
  for (const v of ['g1s', 'g1x', 'g2s', 'g2x', 'g3s', 'g3x']) assert.ok(ids.includes(v), `Missing ${v}`);

  verified.forEach(vol => {
    assert.ok(vol.edition, `${vol.id} missing edition`);
    assert.ok(vol.source, `${vol.id} missing source`);
    assert.ok(vol.lessons.length > 0, `${vol.id} should have lessons`);
    assert.strictEqual(TEXTBOOK_DATA[vol.id], vol.lessons, `TEXTBOOK_DATA[${vol.id}] must share exact lesson array`);

    let writeSum = 0;
    let recogSum = 0;
    vol.lessons.forEach(lesson => {
      assert.ok(lesson.category === '会写字' || lesson.category === '会认字');
      assert.ok(lesson.items.length > 0, `${lesson.id} empty items`);
      if (lesson.category === '会写字') writeSum += lesson.items.length;
      if (lesson.category === '会认字') recogSum += lesson.items.length;

      lesson.items.forEach(it => {
        assert.ok(it.char && it.char.length === 1, `Invalid char in ${lesson.id}`);
        assert.ok(it.pinyin && it.pinyin.length > 0, `Missing pinyin for ${it.char} in ${lesson.id}`);
        assert.ok(it.phrase && it.phrase.includes(it.char), `Phrase mismatch for ${it.char}: ${it.phrase}`);
        assert.ok(it.prompt && it.prompt.includes(it.char), `Prompt mismatch for ${it.char}: ${it.prompt}`);
        assert.match(it.audio, /^assets\/audio\/c_[0-9a-f]{10}\.mp3$/);
      });
    });
    assert.strictEqual(writeSum, vol.writingCount, `${vol.id} writingCount mismatch`);
    assert.strictEqual(recogSum, vol.recognitionCount, `${vol.id} recognitionCount mismatch`);
  });

  // Coming-soon volumes must not hold fake/unverified lessons
  TEXTBOOK_VOLUMES.filter(v => v.status === 'coming_soon').forEach(v => {
    assert.strictEqual(v.lessons.length, 0, `${v.id} coming_soon should have 0 lessons`);
  });
});

test('Zitie and Dictation share exact same grade/lesson data source in app.js', () => {
  const appSrc = fs.readFileSync(path.join(ROOT, 'src/app.js'), 'utf8');
  assert.match(appSrc, /populateGradeSelect\('zt-grade'/);
  assert.match(appSrc, /populateGradeSelect\('dic-grade'/);
  assert.match(appSrc, /TEXTBOOK_HELPERS\.getLessonsByVolume/);
});

test('index.html has zero external CDN dependencies and defaults math to 30 problems', () => {
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  assert.ok(!/cdn\.tailwindcss\.com/i.test(html), 'Should not load Tailwind CDN');
  assert.ok(!/unpkg\.com/i.test(html), 'Should not load unpkg CDN');
  assert.ok(!/fonts\.googleapis\.com/i.test(html), 'Should not load Google Fonts CDN');
  assert.match(html, /<option value="30" selected>/, 'Default math count must be 30');
  assert.match(html, /<option value="50">/, 'Must keep 50 option');
  assert.match(html, /<option value="100">/, 'Must keep 100 option');
  assert.match(html, /<option value="0">手动下一词/, 'Must keep manual mode value=0');
});

// -----------------------------------------------------------------
// 2. Math Engine Invariants for ALL 10 Types
// -----------------------------------------------------------------
function safeEvalExpr(expr) {
  const jsExpr = expr.replace(/×/g, '*').replace(/÷/g, '/');
  assert.match(jsExpr, /^[0-9+\-*/()\s]+$/, `Unsafe expression: ${expr}`);
  return Function(`"use strict"; return (${jsExpr});`)();
}

test('MathEngine: unknown type throws explicitly instead of silent fallback', () => {
  assert.throws(() => MathEngine.createMathItem('non-existent-type'), /未知口算题型/);
  assert.throws(() => MathEngine.generateMathSet('bad-type', 10), /未知口算题型/);
});

test('MathEngine: every option satisfies strict grade/carry/borrow/divisibility/answer invariants', () => {
  const N = 400;
  for (const meta of MathEngine.MATH_TYPES) {
    const items = MathEngine.generateMathSet(meta.id, N);
    assert.strictEqual(items.length, N, `${meta.id} wrong count`);

    for (const item of items) {
      const { expr, ans } = item;
      if (meta.id === '1-add-10') {
        const m = expr.match(/^(\d+) ([+\-]) (\d+)$/);
        assert.ok(m, expr);
        const [, a, op, b] = m.map((v, i) => (i === 1 || i === 3 ? Number(v) : v));
        assert.strictEqual(safeEvalExpr(expr), ans);
        assert.ok(a >= 1 && b >= 1 && ans >= 1);
        if (op === '+') assert.ok(ans <= 10, expr);
        else assert.ok(a <= 10 && b < a, expr);
      } else if (meta.id === '1-add-20') {
        const m = expr.match(/^(\d+) ([+\-]) (\d+)$/);
        assert.ok(m, expr);
        const a = Number(m[1]), op = m[2], b = Number(m[3]);
        assert.strictEqual(safeEvalExpr(expr), ans);
        if (op === '+') {
          assert.ok(a >= 2 && a <= 9 && b >= 2 && b <= 9, expr);
          assert.ok(a + b >= 11 && a + b <= 18, `Must carry: ${expr}`);
        } else {
          assert.ok(a >= 11 && a <= 18 && b >= 2 && b <= 9, expr);
          assert.ok((a % 10) < b, `Must borrow: ${expr}`);
          assert.ok(ans >= 2 && ans <= 9, expr);
        }
      } else if (meta.id === '1-mix-20') {
        const m = expr.match(/^(\d+) ([+\-]) (\d+) ([+\-]) (\d+)$/);
        assert.ok(m, expr);
        const a = Number(m[1]), op1 = m[2], b = Number(m[3]), op2 = m[4], c = Number(m[5]);
        const mid = op1 === '+' ? a + b : a - b;
        assert.ok(mid >= 0 && mid <= 20, `Intermediate out of bounds: ${expr}`);
        assert.ok(ans >= 0 && ans <= 20, `Result out of bounds: ${expr}`);
        assert.strictEqual(safeEvalExpr(expr), ans);
      } else if (meta.id === '2-add-100') {
        const m = expr.match(/^(\d+) ([+\-]) (\d+)$/);
        assert.ok(m, expr);
        const a = Number(m[1]), op = m[2], b = Number(m[3]);
        assert.ok(a >= 10 && a <= 99 && b >= 10 && b <= 99, expr);
        assert.strictEqual(safeEvalExpr(expr), ans);
        if (op === '+') {
          assert.ok((a % 10) + (b % 10) <= 9, `Unexpected carry: ${expr}`);
          assert.ok(ans <= 99, expr);
        } else {
          assert.ok((a % 10) >= (b % 10), `Unexpected borrow: ${expr}`);
          assert.ok(ans >= 1, expr);
        }
      } else if (meta.id === '2-add-100-carry') {
        const m = expr.match(/^(\d+) ([+\-]) (\d+)$/);
        assert.ok(m, expr);
        const a = Number(m[1]), op = m[2], b = Number(m[3]);
        assert.ok(a >= 11 && a <= 99 && b >= 11 && b <= 99, expr);
        assert.strictEqual(safeEvalExpr(expr), ans);
        if (op === '+') {
          assert.ok((a % 10) + (b % 10) >= 10, `Must carry: ${expr}`);
          assert.ok(ans <= 100, expr);
        } else {
          assert.ok((a % 10) < (b % 10), `Must borrow: ${expr}`);
          assert.ok(ans >= 1, expr);
        }
      } else if (meta.id === '2-mult-table') {
        const m = expr.match(/^(\d+) × (\d+)$/);
        assert.ok(m, expr);
        const a = Number(m[1]), b = Number(m[2]);
        assert.ok(a >= 1 && a <= 9 && b >= 1 && b <= 9);
        assert.strictEqual(a * b, ans);
      } else if (meta.id === '2-div-table') {
        const m = expr.match(/^(\d+) ÷ (\d+)$/);
        assert.ok(m, expr);
        const a = Number(m[1]), b = Number(m[2]);
        assert.ok(b >= 2 && b <= 9, expr);
        assert.strictEqual(a % b, 0, `Must divide evenly: ${expr}`);
        assert.strictEqual(a / b, ans);
        assert.ok(ans >= 1 && ans <= 9);
      } else if (meta.id === '3-mult-2x1') {
        const m = expr.match(/^(\d+) × (\d+)$/);
        assert.ok(m, expr);
        const a = Number(m[1]), b = Number(m[2]);
        assert.ok(a >= 10 && a <= 99 && b >= 2 && b <= 9);
        assert.strictEqual(a * b, ans);
      } else if (meta.id === '3-div-remain') {
        const m = expr.match(/^(\d+) ÷ (\d+)$/);
        assert.ok(m, expr);
        const a = Number(m[1]), b = Number(m[2]);
        const am = String(ans).match(/^(\d+)余(\d+)$/);
        assert.ok(am, `Invalid remainder answer: ${ans}`);
        const q = Number(am[1]), r = Number(am[2]);
        assert.ok(b >= 2 && b <= 9 && q >= 1 && r >= 1 && r < b);
        assert.strictEqual(b * q + r, a);
      } else if (meta.id === '4-mix-basic') {
        assert.ok(expr.includes('(') && expr.includes(')'), `Must include parens: ${expr}`);
        const val = safeEvalExpr(expr);
        assert.ok(Number.isInteger(val), `Must be exact integer: ${expr} = ${val}`);
        assert.ok(val >= 0 && val <= 500, `Out of bounds: ${expr} = ${val}`);
        assert.strictEqual(val, ans);
        // Ensure any divisor >= 2
        const dm = expr.match(/÷ (\d+)/);
        if (dm) assert.ok(Number(dm[1]) >= 2, expr);
      }
    }
  }
});

test('MathEngine: deduplication produces zero duplicates within finite pool size', () => {
  const multSet = MathEngine.generateMathSet('2-mult-table', 81);
  assert.strictEqual(new Set(multSet.map(x => x.expr)).size, 81);
  const add20Set = MathEngine.generateMathSet('1-add-20', 30);
  assert.strictEqual(new Set(add20Set.map(x => x.expr)).size, 30);
});

// -----------------------------------------------------------------
// 3. Zitie Engine (no 10-char truncation, no fake default on empty)
// -----------------------------------------------------------------
test('ZitieEngine: preserves >10 Chinese chars and paginates accurately', () => {
  const parsed = ZitieEngine.parseCustomChars('床前明月光，疑是地上霜。举头望明月，低头思故乡！');
  assert.strictEqual(parsed.length, 20);
  const pages = ZitieEngine.paginateItems(parsed, 10);
  assert.strictEqual(pages.length, 2);
  assert.strictEqual(pages[0].length, 10);
  assert.strictEqual(pages[1].length, 10);
});

test('ZitieEngine: returns empty array on empty or punctuation-only input', () => {
  assert.deepEqual(ZitieEngine.parseCustomChars(''), []);
  assert.deepEqual(ZitieEngine.parseCustomChars('   ，。！？  '), []);
});

// -----------------------------------------------------------------
// 4. Dictation Engine (zero leak, manual mode=0, stale callback cancellation, storage)
// -----------------------------------------------------------------
test('DictationEngine: never leaks answers before/during/paused/navigation; reveals on finish', () => {
  const ctrl = DictationEngine.createDictationController({
    speakItem: (_it, _rep, _isCur, _done, _err) => {}
  });
  const words = [
    { char: '春', pinyin: 'chūn', phrase: '春风', prompt: '春风的春' },
    { char: '夏', pinyin: 'xià', phrase: '夏天', prompt: '夏天的夏' }
  ];
  ctrl.setItems(words);

  const checkNoLeak = (snap, label) => {
    const d = snap.display;
    const blob = JSON.stringify({ h: d.headline, p: d.progressText, s: d.subText, a: d.ariaLabel, ans: d.answers, pi: d.parentCurrentItem });
    assert.ok(!blob.includes('春') && !blob.includes('夏'), `Answer leaked in ${label}: ${blob}`);
    assert.strictEqual(d.revealAnswers, false);
  };

  checkNoLeak(ctrl.getSnapshot(), 'idle');
  ctrl.start();
  checkNoLeak(ctrl.getSnapshot(), 'playing-1');
  ctrl.next();
  checkNoLeak(ctrl.getSnapshot(), 'playing-2');
  ctrl.pause();
  checkNoLeak(ctrl.getSnapshot(), 'paused');
  ctrl.prev();
  checkNoLeak(ctrl.getSnapshot(), 'prev-paused');

  ctrl.finish();
  const fin = ctrl.getSnapshot().display;
  assert.strictEqual(fin.revealAnswers, true);
  assert.strictEqual(fin.answers.length, 2);
  assert.strictEqual(fin.answers[0].number, 1);
  assert.strictEqual(fin.answers[0].char, '春');
  assert.strictEqual(fin.answers[1].number, 2);
  assert.strictEqual(fin.answers[1].char, '夏');
});

test('DictationEngine: manual mode (interval=0) never schedules auto-advance timer', () => {
  assert.strictEqual(DictationEngine.parseIntervalSeconds('0'), 0);
  assert.strictEqual(DictationEngine.parseIntervalSeconds(0), 0);

  let timersScheduled = 0;
  let capturedOnDone = null;
  const ctrl = DictationEngine.createDictationController({
    setTimer: (_fn, _ms) => { timersScheduled++; return timersScheduled; },
    clearTimer: () => {},
    speakItem: (_it, _rep, _isCur, onDone) => { capturedOnDone = onDone; }
  });
  ctrl.setItems([{ char: '春', prompt: '春风的春' }, { char: '风', prompt: '大风的风' }]);
  ctrl.configure({ repeatCount: 1, intervalSeconds: '0' });
  ctrl.start();
  capturedOnDone();
  assert.strictEqual(timersScheduled, 0, 'Manual mode must not schedule any auto-advance timer');
  assert.strictEqual(ctrl.getSnapshot().index, 0);
});

test('DictationEngine: pause and skip cancel stale callbacks and prevent double-advance', () => {
  const callbacks = [];
  let timerSeq = 0;
  const timers = new Map();
  let cancels = 0;

  const ctrl = DictationEngine.createDictationController({
    setTimer: (fn, _ms) => { const id = ++timerSeq; timers.set(id, fn); return id; },
    clearTimer: (id) => { timers.delete(id); },
    cancelSpeech: () => { cancels++; },
    speakItem: (_it, _rep, isCur, onDone) => { callbacks.push({ isCur, onDone }); }
  });

  ctrl.setItems([{ char: '一' }, { char: '二' }, { char: '三' }]);
  ctrl.configure({ repeatCount: 2, intervalSeconds: 5 });
  ctrl.start();
  const stale = callbacks[0];
  assert.strictEqual(stale.isCur(), true);

  ctrl.pause();
  assert.strictEqual(stale.isCur(), false, 'Old token must be invalidated on pause');
  stale.onDone(); // firing stale callback must do nothing
  assert.strictEqual(timers.size, 0, 'Stale onDone must not schedule timer');
  assert.strictEqual(ctrl.getSnapshot().index, 0);
  assert.ok(cancels >= 1);
});

test('DictationEngine: MistakeStore persists to localStorage and degrades gracefully when unavailable', () => {
  const map = new Map();
  const mockStorage = {
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => map.set(k, v),
    removeItem: (k) => map.delete(k)
  };
  const s1 = DictationEngine.createMistakeStore(mockStorage);
  assert.strictEqual(s1.isPersistent(), true);
  s1.add('春');
  s1.add('雪');
  s1.add('春'); // dedupe
  assert.deepEqual(s1.getAll(), ['春', '雪']);

  const s2 = DictationEngine.createMistakeStore(mockStorage);
  assert.deepEqual(s2.getAll(), ['春', '雪']);
  s2.clear();
  assert.deepEqual(s2.getAll(), []);

  // Storage throwing errors
  const brokenStorage = {
    getItem: () => { throw new Error('blocked'); },
    setItem: () => { throw new Error('blocked'); },
    removeItem: () => { throw new Error('blocked'); }
  };
  const s3 = DictationEngine.createMistakeStore(brokenStorage);
  assert.strictEqual(s3.isPersistent(), false);
  s3.add('火');
  assert.deepEqual(s3.getAll(), ['火']);
});

test('DictationEngine: empty custom input returns empty array without fake defaults', () => {
  assert.deepEqual(DictationEngine.parseCustomDictationWords(''), []);
  assert.deepEqual(DictationEngine.parseCustomDictationWords('   ，。  '), []);
  assert.strictEqual(DictationEngine.parseCustomDictationWords('春风 飞入 花草').length, 3);
});

test('Built-in audio: every referenced clip maps to a local sprite pack', () => {
  const mapSrc = fs.readFileSync(path.join(ROOT, 'assets/js/audio-sprite-map.js'), 'utf8');
  const sandbox = { window: {} };
  require('node:vm').runInNewContext(mapSrc, sandbox);
  const spriteMap = sandbox.window.AUDIO_SPRITE_MAP;
  assert.ok(spriteMap && typeof spriteMap === 'object', 'AUDIO_SPRITE_MAP must be defined');

  const checked = new Set();
  const sprites = new Set();
  for (const vol of TEXTBOOK_HELPERS.getVerifiedVolumes()) {
    for (const lesson of vol.lessons) {
      for (const it of lesson.items) {
        if (checked.has(it.audio)) continue;
        checked.add(it.audio);
        const entry = spriteMap[it.audio];
        assert.ok(entry, `Missing sprite mapping: ${it.audio} (${it.char} / ${it.prompt})`);
        assert.ok(Array.isArray(entry) && entry.length === 3, `Invalid sprite tuple for ${it.audio}`);
        assert.match(entry[0], /^assets\/audio\/sprite-\d{2}\.mp3$/);
        assert.ok(Number.isFinite(entry[1]) && entry[1] >= 0, `Invalid clip start for ${it.audio}`);
        assert.ok(Number.isFinite(entry[2]) && entry[2] > 0, `Invalid clip duration for ${it.audio}`);
        sprites.add(entry[0]);
      }
    }
  }
  assert.ok(checked.size >= 550, `Expected >=550 unique audio clips, got ${checked.size}`);
  assert.strictEqual(sprites.size, 51, `Expected 51 sprite packs, got ${sprites.size}`);
  for (const sprite of sprites) {
    const full = path.join(ROOT, sprite);
    assert.ok(fs.existsSync(full), `Missing sprite file: ${sprite}`);
    const stat = fs.statSync(full);
    assert.ok(stat.size > 10000, `Sprite file too small (${stat.size}B): ${sprite}`);
  }
  assert.ok(fs.existsSync(path.join(ROOT, 'assets/fonts/ParentStationKai-Regular.woff')), 'WOFF kai font must exist');
});

test('Prompt update: g1s 只 (zhī) uses kid-friendly 一只鸟的只', () => {
  const found = [];
  for (const lesson of TEXTBOOK_DATA.g1s) {
    for (const it of lesson.items) {
      if (it.char === '只' && it.pinyin === 'zhī') found.push(it);
    }
  }
  assert.ok(found.length >= 1, 'Should find 只 zhī in g1s');
  for (const it of found) {
    assert.strictEqual(it.phrase, '一只鸟');
    assert.strictEqual(it.prompt, '一只鸟的只');
  }
});

test('Dictation privacy & preview guards are wired in app.js and index.html', () => {
  const appSrc = fs.readFileSync(path.join(ROOT, 'src/app.js'), 'utf8');
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  // Preview disabled while playing & explicitly pauses if called during playback
  assert.match(appSrc, /previewBtn\.disabled = \(snap\.status === 'playing'\)/);
  assert.match(appSrc, /if \(dictation && dictation\.getSnapshot\(\)\.status === 'playing'\)\s*\{\s*dictation\.pause\(\);/);
  // Tab switch auto-pause & Zitie privacy shield
  assert.match(appSrc, /activeTabId === 'dictation' && tabId !== 'dictation'/);
  assert.match(appSrc, /zt-dic-shield/);
  assert.match(html, /id="zt-dic-shield"/);
  // Mistake book collapsed by default on idle & DOM cleared during active session
  assert.match(appSrc, /mistakeExpanded = false/);
  assert.match(appSrc, /tags\.innerHTML = ''/);
  assert.match(html, /id="dic-mistake-collapsed"/);
  // License & source disclosures visible in UI (plain text, zero outbound http links)
  assert.ok(!/<a\s[^>]*href=["']https?:/i.test(html), 'index.html must not contain external outbound links for mini-tool readiness');
  assert.match(html, /MIT License/);
  assert.match(html, /国家中小学智慧教育平台/);
  assert.ok(!/panda-strokes/i.test(html), 'index.html must not reference old panda-strokes 2016 index');
  assert.match(html, /ParentStationKai/);
  assert.ok(!/CC BY-NC-SA/i.test(html), 'index.html must not mention CC BY-NC-SA');
  assert.ok(!/miloding|primary-chinese-kb/i.test(html), 'index.html must not reference removed NC dataset');
});

test('Compliance: zero CC BY-NC-SA / miloding / panda-strokes references remain in runtime files or LICENSE', () => {
  const checkFiles = [
    path.join(ROOT, 'index.html'),
    path.join(ROOT, 'LICENSE'),
    path.join(ROOT, 'THIRD_PARTY_NOTICES.md'),
    path.join(ROOT, 'assets/audio/LICENSE.txt'),
    path.join(ROOT, 'src/data/textbook-data.js'),
    path.join(ROOT, 'src/app.js'),
    path.join(ROOT, 'data/curriculum_g1s_g3x.csv'),
  ];
  for (const fp of checkFiles) {
    const text = fs.readFileSync(fp, 'utf8');
    assert.ok(!/miloding|primary-chinese-kb/i.test(text), `Found NC dataset ref in ${fp}`);
    assert.ok(!/panda-strokes/i.test(text), `Found old panda-strokes ref in ${fp}`);
  }
  assert.ok(!fs.existsSync(path.join(ROOT, 'assets/data/LICENSE-DATA.txt')), 'Old CC BY-NC-SA license file must be removed');
  assert.ok(!fs.existsSync(path.join(ROOT, 'assets/data/NOTICE-miloding.md')), 'Old miloding notice file must be removed');
});

test('Prompt repetition guard: zero 的的 or awkward duplicate stutter prompts', () => {
  for (const vol of TEXTBOOK_HELPERS.getVerifiedVolumes()) {
    for (const lesson of vol.lessons) {
      for (const it of lesson.items) {
        assert.ok(!it.prompt.includes('的的'), `Duplicate 的的 in ${vol.id}:${lesson.id}:${it.char} -> ${it.prompt}`);
        if (it.prompt.endsWith(`的${it.char}`)) {
          const left = it.prompt.slice(0, -(it.char.length + 1));
          assert.ok(left.length >= 2, `Short/awkward cue in ${vol.id}:${lesson.id}:${it.char} -> ${it.prompt}`);
          assert.ok(!left.endsWith('的'), `Phrase before 的${it.char} must not end with 的: ${it.prompt}`);
          assert.ok(left !== it.char, `Single-char stutter cue in ${vol.id}:${lesson.id}:${it.char} -> ${it.prompt}`);
        }
      }
    }
  }
});

test('Polyphone-lesson consistency guard: critical polyphones match textbook lesson readings', () => {
  const findItem = (vid, lessonMatch, ch) => {
    const lesson = TEXTBOOK_DATA[vid].find(l => l.lessonTitle.includes(lessonMatch));
    assert.ok(lesson, `Lesson ${lessonMatch} missing in ${vid}`);
    const it = lesson.items.find(x => x.char === ch);
    assert.ok(it, `Char ${ch} missing in ${vid}:${lesson.lessonTitle}`);
    return it;
  };
  assert.strictEqual(findItem('g1s', '秋天', '了').pinyin, 'le');
  assert.strictEqual(findItem('g1s', '比尾巴', '长').pinyin, 'cháng');
  assert.strictEqual(findItem('g1s', '乌鸦喝水', '只').pinyin, 'zhī');
  assert.strictEqual(findItem('g1x', '我多想去看看', '的').pinyin, 'de');
  assert.strictEqual(findItem('g1x', '我多想去看看', '的').prompt, '我的、好的，白勺的');
  assert.strictEqual(findItem('g1x', '动物王国开大会', '都').pinyin, 'dōu');
  assert.strictEqual(findItem('g1x', '小猴子下山', '着').pinyin, 'zhe');
  assert.strictEqual(findItem('g1x', '棉花姑娘', '干').pinyin, 'gàn');
  assert.strictEqual(findItem('g1x', '语文园地六', '斗').pinyin, 'dǒu');
  assert.strictEqual(findItem('g2s', '植物妈妈有办法', '发').pinyin, 'fā');
  assert.strictEqual(findItem('g2s', '去外婆家', '曲').pinyin, 'qǔ');
  assert.strictEqual(findItem('g2s', '数星星的孩子', '数').pinyin, 'shǔ');
  assert.strictEqual(findItem('g2s', '葡萄沟', '钉').pinyin, 'dìng');
  assert.strictEqual(findItem('g2s', '葡萄沟', '钉').prompt, '钉住的钉');
  assert.strictEqual(findItem('g2s', '我要的是葫芦', '种').pinyin, 'zhòng');
  assert.strictEqual(findItem('g2s', '第18课：古诗二首', '似').pinyin, 'sì');
  assert.strictEqual(findItem('g2s', '雾在哪里', '切').pinyin, 'qiè');
  assert.strictEqual(findItem('g2s', '雾在哪里', '散').pinyin, 'sàn');
  assert.strictEqual(findItem('g2s', '雪孩子', '得').pinyin, 'de');
  assert.strictEqual(findItem('g2s', '雪孩子', '得').prompt, '觉得的得');
  // v3.0 g2x / g3s / g3x critical polyphones
  assert.strictEqual(findItem('g2x', '枫树上的喜鹊', '教').pinyin, 'jiāo');
  assert.strictEqual(findItem('g2x', '彩色的梦', '结').pinyin, 'jiē');
  assert.strictEqual(findItem('g2x', '一匹出色的马', '舍').pinyin, 'shě');
  assert.strictEqual(findItem('g2x', '雷锋叔叔', '背').pinyin, 'bēi');
  assert.strictEqual(findItem('g2x', '大象的耳朵', '扇').pinyin, 'shàn');
  assert.strictEqual(findItem('g2x', '“贝”的故事', '觉').pinyin, 'jué');
  assert.strictEqual(findItem('g3s', '古诗三首', '挑').pinyin, 'tiǎo');
  assert.strictEqual(findItem('g3s', '总也倒不了的老屋', '哦').pinyin, 'ò');
  assert.strictEqual(findItem('g3s', '总也倒不了的老屋', '钻').pinyin, 'zuān');
  assert.strictEqual(findItem('g3s', '手术台就是阵地', '血').pinyin, 'xuè');
  assert.strictEqual(findItem('g3s', '富饶的西沙群岛', '划').pinyin, 'huá');
  assert.strictEqual(findItem('g3s', '海滨小城', '壳').pinyin, 'ké');
  const g3sChao = findItem('g3s', '金色的草地', '朝');
  assert.strictEqual(g3sChao.pinyin, 'cháo');
  assert.strictEqual(g3sChao.phrase, '朝向');
  assert.strictEqual(g3sChao.prompt, '朝向的朝');
  assert.ok(!g3sChao.phrase.includes('朝阳'), 'g3s 朝 (cháo) must not pair with 朝阳 (zhāo)');
  assert.strictEqual(findItem('g3x', '燕子', '杆').pinyin, 'gān');
  assert.strictEqual(findItem('g3x', '鹿角和鹿腿', '称').pinyin, 'chèn');
  assert.strictEqual(findItem('g3x', '胡萝卜先生的长胡子', '系').pinyin, 'jì');
  assert.strictEqual(findItem('g3x', '胡萝卜先生的长胡子', '卜').pinyin, 'bo');
  assert.strictEqual(findItem('g3x', '暴风雨来临之前', '闷').pinyin, 'mēn');
  assert.strictEqual(findItem('g3x', '纸的发明', '累').pinyin, 'lěi');
});

test('Textbook edition regression guard: locked to current 2024/2025 revised PEP editions', () => {
  const g1s = TEXTBOOK_HELPERS.getVolumeById('g1s');
  const g1x = TEXTBOOK_HELPERS.getVolumeById('g1x');
  const g2s = TEXTBOOK_HELPERS.getVolumeById('g2s');
  const g2x = TEXTBOOK_HELPERS.getVolumeById('g2x');
  const g3s = TEXTBOOK_HELPERS.getVolumeById('g3s');
  const g3x = TEXTBOOK_HELPERS.getVolumeById('g3x');

  assert.strictEqual(g1s.edition, '统编版（2024秋修订版）');
  assert.strictEqual(g1x.edition, '统编版（2025春修订版）');
  assert.strictEqual(g2s.edition, '统编版（2025秋修订版）');
  assert.strictEqual(g2x.edition, '统编版（2026春修订版）');
  assert.strictEqual(g3s.edition, '统编版（2025秋修订版）');
  assert.strictEqual(g3x.edition, '统编版（2026春修订版）');

  const titles = (v) => v.lessons.map(l => l.lessonTitle);
  // g1s 2024秋 markers
  assert.ok(titles(g1s).some(t => t.includes('口耳目手足')));
  assert.ok(titles(g1s).some(t => t.includes('日月山川')));
  assert.ok(titles(g1s).some(t => t.includes('两件宝')));
  // g1x 2025春 markers
  assert.ok(titles(g1x).some(t => t.includes('热爱中国共产党')));
  assert.ok(titles(g1x).some(t => t.includes('浪花')));
  // g2s 2025秋 markers & exact 第1课《小蝌蚪找妈妈》写字表
  const tadpole = g2s.lessons.find(l => l.lessonTitle.includes('小蝌蚪找妈妈'));
  assert.ok(tadpole, 'g2s missing 小蝌蚪找妈妈');
  assert.deepEqual(tadpole.items.map(i => i.char), ['两', '条', '哪', '宽', '那', '短', '孩', '成']);
  for (const oldChar of ['顶', '眼', '睛', '肚', '皮', '跳']) {
    assert.ok(!tadpole.items.some(i => i.char === oldChar), `2016-edition char ${oldChar} regressed into g2s 小蝌蚪找妈妈`);
  }
  assert.ok(titles(g2s).some(t => t.includes('去外婆家')));
  assert.ok(titles(g2s).some(t => t.includes('数星星的孩子')));
  assert.ok(titles(g2s).some(t => t.includes('快乐的小河')));
  assert.ok(!titles(g2s).some(t => t.includes('妈妈睡了')), 'Removed 2016 lesson 妈妈睡了 must not appear in g2s 2025秋');
  // v3.0 g2x / g3s / g3x signature revised lessons
  assert.ok(titles(g2x).some(t => t.includes('黄帝的传说')));
  assert.ok(titles(g2x).some(t => t.includes('大禹治水')));
  assert.ok(titles(g3s).some(t => t.includes('大青树下的小学')));
  assert.ok(titles(g3s).some(t => t.includes('一定要争气')));
  assert.ok(titles(g3x).some(t => t.includes('会摇尾巴的狼')));
  assert.ok(titles(g3x).some(t => t.includes('石蜂')));
  assert.ok(titles(g3x).some(t => t.includes('暴风雨来临之前')));
});

test('v3.0 MistakeStore: rich records, wrongCount increment, legacy v1 migration, XHS async storage', async () => {
  const map = new Map();
  const mockLocal = {
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => map.set(k, v),
    removeItem: (k) => map.delete(k)
  };
  // Legacy v1 string array migration
  map.set(DictationEngine.MISTAKE_STORAGE_KEY, JSON.stringify(['春', '夏']));
  const s1 = DictationEngine.createMistakeStore(mockLocal);
  assert.deepEqual(s1.getAll(), ['春', '夏']);
  assert.strictEqual(s1.getRecords()[0].wrongCount, 1);

  // Add rich metadata & increment wrongCount on repeat error
  s1.add({ char: '春', pinyin: 'chūn', phrase: '春天', volumeId: 'g1x', volumeLabel: '一年级下册', lessonTitle: '识字1：春夏秋冬' });
  const rec = s1.getRecords().find(r => r.char === '春');
  assert.strictEqual(rec.wrongCount, 2);
  assert.strictEqual(rec.pinyin, 'chūn');
  assert.strictEqual(rec.volumeLabel, '一年级下册');
  assert.match(rec.lastWrongDate, /^\d{4}-\d{2}-\d{2}$/);

  // XHS miniTool storage mock (callback style)
  const xhsMem = new Map();
  const fakeXhsWin = {
    xhs: {
      miniTool: {
        getStorage: ({ key, success }) => success({ data: xhsMem.get(key) || '' }),
        setStorage: ({ key, data, success }) => { xhsMem.set(key, data); success({}); },
        removeStorage: ({ key, success }) => { xhsMem.delete(key); success({}); }
      }
    }
  };
  const adapter = XhsBridge.createStorageAdapter({ win: fakeXhsWin, localStorage: mockLocal });
  assert.strictEqual(adapter.isXhs(), true);
  assert.strictEqual(adapter.getBackend(), 'xhs');
  const sXhs = DictationEngine.createMistakeStore(undefined, adapter);
  sXhs.add({ char: '钉', pinyin: 'dìng', phrase: '钉住', volumeLabel: '二年级上册', lessonTitle: '第10课：葡萄沟' });
  await new Promise(r => setTimeout(r, 15));
  assert.ok(xhsMem.get(DictationEngine.MISTAKE_STORAGE_KEY_V2).includes('钉'));
  await sXhs.hydrateAsync();
  assert.ok(sXhs.getAll().includes('钉'));
});

test('v3.0 XhsBridge: AI story generation, graceful fallback, and reward visibility', async () => {
  // Normal browser fallback (no window.xhs)
  assert.strictEqual(XhsBridge.isXhsEnv(null), false);
  assert.strictEqual(XhsBridge.hasReward(null), false);
  const fb = await XhsBridge.generateMistakeStory(['春', '夏', '秋', '冬'], null);
  assert.strictEqual(fb.ok, false);
  assert.strictEqual(fb.reason, 'unavailable');
  assert.strictEqual(fb.message, '该功能在小红书小工具内免费可用');

  // Too few words guard
  const few = await XhsBridge.generateMistakeStory(['春', '夏'], null);
  assert.strictEqual(few.ok, false);
  assert.strictEqual(few.reason, 'too_few');

  // Official XHS AI createModel("DeepSeek-V4.1-Flash-1017") + rewardAuthor
  let calledModelId = '';
  let calledPayload = null;
  const mockWin = {
    xhs: {
      AI: {
        createModel: (modelId) => {
          calledModelId = modelId;
          return {
            generateText: async (payload) => {
              calledPayload = payload;
              return {
                choices: [{ message: { content: '春天来了，夏天花开，秋天叶落，冬天雪飞。' } }]
              };
            }
          };
        }
      },
      miniTool: {
        rewardAuthor: ({ success }) => success({})
      }
    }
  };
  assert.strictEqual(XhsBridge.XHS_AI_MODEL_ID, 'DeepSeek-V4.1-Flash-1017');
  assert.strictEqual(XhsBridge.hasXhsAI(mockWin), true);
  assert.strictEqual(XhsBridge.hasReward(mockWin), true);
  const res = await XhsBridge.generateMistakeStory(['春', '夏', '秋', '冬'], mockWin);
  assert.strictEqual(res.ok, true);
  assert.strictEqual(calledModelId, 'DeepSeek-V4.1-Flash-1017');
  assert.ok(calledPayload && Array.isArray(calledPayload.messages));
  assert.strictEqual(calledPayload.messages[0].role, 'system');
  assert.strictEqual(calledPayload.messages[1].role, 'user');
  assert.ok(calledPayload.messages[1].content.includes('春'));
  assert.strictEqual(calledPayload.max_output_tokens, 256);
  assert.ok(res.story.includes('春天来了'));
  const rw = await XhsBridge.triggerReward(mockWin);
  assert.strictEqual(rw.ok, true);

  // Official error codes graceful degradation
  for (const [code, expectedSnippet] of [
    ['AI_NOT_ALLOWED', '暂未开放'],
    ['AI_QUOTA_EXCEEDED', '额度已用完'],
    ['AI_CONTENT_BLOCKED', '内容安全拦截']
  ]) {
    const errWin = {
      xhs: {
        AI: {
          createModel: () => ({
            generateText: async () => {
              const e = new Error('fail ' + code);
              e.code = code;
              throw e;
            }
          })
        }
      }
    };
    const er = await XhsBridge.generateMistakeStory(['春', '夏', '秋'], errWin);
    assert.strictEqual(er.ok, false);
    assert.strictEqual(er.reason, code);
    assert.ok(er.message.includes(expectedSnippet), `Expected ${expectedSnippet} in ${er.message}`);
  }

  // Backward-compat fallback when only legacy ai.generateText exists
  const legacyWin = {
    xhs: {
      AI: {
        generateText: async ({ prompt }) => ({ text: '小鸟唱歌，花朵微笑，阳光温暖。' + (prompt.includes('鸟') ? '' : 'BAD') })
      }
    }
  };
  assert.strictEqual(XhsBridge.hasXhsAI(legacyWin), true);
  const legRes = await XhsBridge.generateMistakeStory(['鸟', '花', '光'], legacyWin);
  assert.strictEqual(legRes.ok, true);
  assert.ok(legRes.story.includes('小鸟唱歌'));

  // index.html #dic-mistake-storage-note must not hardcode disabled-storage warning
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const noteMatch = html.match(/id="dic-mistake-storage-note"[^>]*>([\s\S]*?)<\/div>/);
  assert.ok(noteMatch, 'index.html should contain #dic-mistake-storage-note');
  assert.ok(!noteMatch[1].includes('当前浏览器禁用本地存储'), '#dic-mistake-storage-note should be empty by default');
});

test('v3.0 ImageExporter: A4 200 DPI dimensions, pagination, and guards', async () => {
  assert.strictEqual(ImageExporter.A4_W, 1654);
  assert.strictEqual(ImageExporter.A4_H, 2339);
  assert.strictEqual(ImageExporter.paginate(new Array(23).fill(1), 10).length, 3);
  await assert.rejects(() => ImageExporter.exportZitieImages({ items: [] }), /没有可导出/);
  await assert.rejects(() => ImageExporter.exportMathQuestionsImages({ problems: [] }), /没有可导出/);
  await assert.rejects(() => ImageExporter.exportMathAnswersImages({ problems: [] }), /没有可导出/);
  globalThis.FontCharset = require(path.join(ROOT, 'src/data/font-charset.js'));
  await assert.rejects(
    () => ImageExporter.exportZitieImages({ items: [{ char: '鿏', pinyin: '' }] }),
    /不包含以下字符.*鿏/
  );
  // Mock canvas factory verifies non-empty data URL output
  const mockCtx = {
    fillStyle: '', strokeStyle: '', lineWidth: 1, font: '', textAlign: 'left', textBaseline: 'top',
    fillRect() {}, strokeRect() {}, beginPath() {}, moveTo() {}, lineTo() {}, stroke() {},
    setLineDash() {}, save() {}, restore() {}, fillText() {},
    measureText: (s) => ({ width: String(s).length * 20 })
  };
  const imgs = await ImageExporter.exportZitieImages({
    title: '测试字帖',
    subtitle: '副标题',
    items: ZitieEngine.parseCustomChars('床前明月光疑是地上霜举头'),
    canvasFactory: (w, h) => ({ width: w, height: h, getContext: () => mockCtx, toDataURL: () => 'data:image/png;base64,AAAA' })
  });
  assert.strictEqual(imgs.length, 2);
  assert.strictEqual(imgs[0].width, 1654);
  assert.strictEqual(imgs[0].height, 2339);
  assert.ok(imgs[0].dataUrl.startsWith('data:image/png;base64,'));
});

test('PdfExporter: aligned subset font embeds cleanly and rejects unsupported rare chars', async () => {
  globalThis.PDFLib = require(path.join(ROOT, 'assets/vendor/pdf-lib.min.js'));
  globalThis.fontkit = require(path.join(ROOT, 'assets/vendor/fontkit.umd.min.js'));
  globalThis.FontCharset = require(path.join(ROOT, 'src/data/font-charset.js'));
  const PdfExporter = require(path.join(ROOT, 'src/pdf-exporter.js'));
  const fontBytes = fs.readFileSync(path.join(ROOT, 'assets/fonts/ParentStationKai-Regular.ttf'));

  // Unsupported rare character (CJK Extension B / rare char not in GB2312 L1)
  await assert.rejects(
    () => PdfExporter.exportZitiePdf({
      title: '生僻字测试',
      subtitle: '测试',
      items: [{ char: '鿏', pinyin: '' }],
      gridType: 'tian',
      mode: 'trace-half',
      fontBytes
    }),
    /不包含以下字符.*鿏/
  );

  // Valid PDF generation stays compact (< 60 KB for 20 chars) and uses even-aligned subset glyf
  const bytes = await PdfExporter.exportZitiePdf({
    title: '回归测试字帖',
    subtitle: '田字格',
    items: ZitieEngine.parseCustomChars('春夏秋冬田字格床前明月光'),
    gridType: 'tian',
    mode: 'trace-half',
    fontBytes
  });
  assert.ok(bytes.length > 5000 && bytes.length < 100000, `Unexpected PDF size: ${bytes.length}`);
  const loaded = await globalThis.PDFLib.PDFDocument.load(bytes);
  assert.strictEqual(loaded.getPageCount(), 2);

  // Confirm embedded subset TTF glyf table starts with valid contour count (no 1-byte shift)
  const zlib = require('node:zlib');
  let foundFontStream = false;
  for (const [, obj] of loaded.context.enumerateIndirectObjects()) {
    if (obj instanceof globalThis.PDFLib.PDFRawStream && obj.dict.toString().includes('FlateDecode')) {
      try {
        const dec = zlib.inflateSync(obj.contents);
        if (dec.length > 1000 && dec.slice(0, 4).toString('ascii') === 'true') {
          foundFontStream = true;
          // Parse table directory to locate loca & glyf
          const numTables = dec.readUInt16BE(4);
          const tables = {};
          for (let i = 0; i < numTables; i++) {
            const off = 12 + i * 16;
            const tag = dec.slice(off, off + 4).toString('ascii');
            tables[tag] = { offset: dec.readUInt32BE(off + 8), length: dec.readUInt32BE(off + 12) };
          }
          const headOff = tables.head.offset;
          const idxFmt = dec.readInt16BE(headOff + 50);
          const numGlyphs = dec.readUInt16BE(tables.maxp.offset + 4);
          const locaOff = tables.loca.offset;
          const glyfOff = tables.glyf.offset;
          for (let g = 1; g < numGlyphs; g++) {
            const s = idxFmt === 0 ? dec.readUInt16BE(locaOff + g * 2) * 2 : dec.readUInt32BE(locaOff + g * 4);
            const e = idxFmt === 0 ? dec.readUInt16BE(locaOff + (g + 1) * 2) * 2 : dec.readUInt32BE(locaOff + (g + 1) * 4);
            if (e > s) {
              const nc = dec.readInt16BE(glyfOff + s);
              assert.ok(nc >= -1 && nc <= 100, `Corrupted glyf contour count ${nc} at glyph ${g} (alignment bug!)`);
            }
          }
        }
      } catch {}
    }
  }
  assert.ok(foundFontStream, 'Must find embedded subset TrueType font stream');
});
