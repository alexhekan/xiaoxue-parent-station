/**
 * 小学生家长减负工作台 · 听写状态机与错词本引擎
 * - 零答案泄露：idle/playing/paused 绝不暴露汉字、拼音或提示词
 * - 单调 playbackToken：暂停/上一题/下一题/切换课程时取消全部定时器与语音并忽略过期回调
 * - 安全间隔解析：0 表示手动模式，绝不误判为 8 秒自动跳转
 * - 错词本持久化到 localStorage（失败时优雅降级为内存存储）
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.DictationEngine = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  var MISTAKE_STORAGE_KEY = 'xiaoxue_parent_station_mistakes_v1';
  var MISTAKE_STORAGE_KEY_V2 = 'xiaoxue_parent_station_mistakes_v2';

  function formatLocalDate(d) {
    var dt = d || new Date();
    var y = dt.getFullYear();
    var m = String(dt.getMonth() + 1).padStart(2, '0');
    var day = String(dt.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }

  function parseIntervalSeconds(rawValue) {
    if (rawValue === 0 || rawValue === '0') return 0;
    var n = Number.parseInt(rawValue, 10);
    if (Number.isNaN(n) || n < 0) return 8;
    return n;
  }

  function parseRepeatCount(rawValue) {
    var n = Number.parseInt(rawValue, 10);
    if (Number.isNaN(n) || n < 1) return 2;
    return Math.min(3, n);
  }

  function parseCustomDictationWords(rawText) {
    var text = typeof rawText === 'string' ? rawText.trim() : '';
    if (!text) return [];
    var parts = text.split(/[\s,，、；;。.!！?？]+/).filter(Boolean);
    var out = [];
    parts.forEach(function (part) {
      if (/[\u3400-\u4dbf\u4e00-\u9fffA-Za-z0-9]/.test(part)) {
        out.push({
          char: part,
          pinyin: '',
          phrase: '',
          prompt: part,
          audio: ''
        });
      }
    });
    return out;
  }

  function normalizeRecord(raw) {
    if (typeof raw === 'string') {
      var ch = raw.trim();
      if (!ch) return null;
      return {
        char: ch,
        pinyin: '',
        phrase: '',
        prompt: ch,
        audio: '',
        volumeId: '',
        volumeLabel: '',
        lessonId: '',
        lessonTitle: '',
        wrongCount: 1,
        lastWrongDate: formatLocalDate()
      };
    }
    if (!raw || typeof raw !== 'object') return null;
    var word = raw.char ? String(raw.char).trim() : '';
    if (!word) return null;
    var cnt = Number.parseInt(raw.wrongCount, 10);
    return {
      char: word,
      pinyin: raw.pinyin ? String(raw.pinyin) : '',
      phrase: raw.phrase ? String(raw.phrase) : '',
      prompt: raw.prompt ? String(raw.prompt) : word,
      audio: raw.audio ? String(raw.audio) : '',
      volumeId: raw.volumeId ? String(raw.volumeId) : '',
      volumeLabel: raw.volumeLabel ? String(raw.volumeLabel) : '',
      lessonId: raw.lessonId ? String(raw.lessonId) : '',
      lessonTitle: raw.lessonTitle ? String(raw.lessonTitle) : '',
      wrongCount: (!Number.isNaN(cnt) && cnt > 0) ? cnt : 1,
      lastWrongDate: raw.lastWrongDate ? String(raw.lastWrongDate) : formatLocalDate()
    };
  }

  function createMistakeStore(storage, asyncAdapter) {
    var records = [];
    var persistent = true;
    var lastWarning = '';
    var backend = 'memory';

    function getStore() {
      if (asyncAdapter && typeof asyncAdapter.getItemSync === 'function') return null;
      if (storage !== undefined) return storage;
      try {
        return typeof window !== 'undefined' ? window.localStorage : null;
      } catch (_e) {
        return null;
      }
    }

    function dedupeRecords(arr) {
      var byChar = new Map();
      (Array.isArray(arr) ? arr : []).forEach(function (item) {
        var rec = normalizeRecord(item);
        if (!rec) return;
        if (!byChar.has(rec.char)) {
          byChar.set(rec.char, rec);
        } else {
          var prev = byChar.get(rec.char);
          prev.wrongCount = Math.max(prev.wrongCount, rec.wrongCount);
          if (rec.lastWrongDate && (!prev.lastWrongDate || rec.lastWrongDate >= prev.lastWrongDate)) {
            prev.lastWrongDate = rec.lastWrongDate;
          }
          if (!prev.pinyin && rec.pinyin) prev.pinyin = rec.pinyin;
          if (!prev.phrase && rec.phrase) prev.phrase = rec.phrase;
          if (!prev.audio && rec.audio) prev.audio = rec.audio;
          if (!prev.volumeLabel && rec.volumeLabel) prev.volumeLabel = rec.volumeLabel;
          if (!prev.lessonTitle && rec.lessonTitle) prev.lessonTitle = rec.lessonTitle;
        }
      });
      return Array.from(byChar.values());
    }

    function parseRaw(rawV2, rawV1) {
      if (rawV2) {
        var parsedV2 = JSON.parse(rawV2);
        return dedupeRecords(parsedV2);
      }
      if (rawV1) {
        var parsedV1 = JSON.parse(rawV1);
        return dedupeRecords(parsedV1);
      }
      return [];
    }

    function load() {
      if (asyncAdapter) {
        try {
          var aRawV2 = asyncAdapter.getItemSync(MISTAKE_STORAGE_KEY_V2);
          var aRawV1 = asyncAdapter.getItemSync(MISTAKE_STORAGE_KEY);
          records = parseRaw(aRawV2, aRawV1);
          backend = asyncAdapter.getBackend ? asyncAdapter.getBackend() : 'localStorage';
          persistent = backend !== 'memory';
          return records.map(function (r) { return r.char; });
        } catch (_e) {
          persistent = false;
          backend = 'memory';
          return records.map(function (r) { return r.char; });
        }
      }
      var s = getStore();
      if (!s) {
        persistent = false;
        backend = 'memory';
        return records.map(function (r) { return r.char; });
      }
      try {
        var rawV2 = s.getItem(MISTAKE_STORAGE_KEY_V2);
        var rawV1 = s.getItem(MISTAKE_STORAGE_KEY);
        records = parseRaw(rawV2, rawV1);
        persistent = true;
        backend = 'localStorage';
        // Auto-migrate legacy v1 string array into v2 rich structure
        if (!rawV2 && rawV1 && records.length > 0) {
          try { s.setItem(MISTAKE_STORAGE_KEY_V2, JSON.stringify(records)); } catch (_m) {}
        }
        return records.map(function (r) { return r.char; });
      } catch (_e) {
        persistent = false;
        backend = 'memory';
        return records.map(function (r) { return r.char; });
      }
    }

    function save(list) {
      records = dedupeRecords(list);
      var serialized = JSON.stringify(records);
      if (asyncAdapter) {
        var syncOk = asyncAdapter.setItemSync ? asyncAdapter.setItemSync(MISTAKE_STORAGE_KEY_V2, serialized) : false;
        persistent = syncOk || (asyncAdapter.isXhs && asyncAdapter.isXhs());
        backend = asyncAdapter.getBackend ? asyncAdapter.getBackend() : (syncOk ? 'localStorage' : 'memory');
        if (asyncAdapter.setAsync) {
          asyncAdapter.setAsync(MISTAKE_STORAGE_KEY_V2, serialized).then(function (res) {
            if (res && res.backend) backend = res.backend;
            if (res && res.warning) lastWarning = res.warning;
            else lastWarning = '';
            persistent = Boolean(res && res.ok);
          });
        }
        return persistent;
      }
      var s = getStore();
      if (!s) {
        persistent = false;
        backend = 'memory';
        return false;
      }
      try {
        s.setItem(MISTAKE_STORAGE_KEY_V2, serialized);
        s.setItem(MISTAKE_STORAGE_KEY, JSON.stringify(records.map(function (r) { return r.char; })));
        persistent = true;
        backend = 'localStorage';
        lastWarning = '';
        return true;
      } catch (_e) {
        persistent = false;
        backend = 'memory';
        lastWarning = '存储空间不可用，错字本仅在本次页面有效';
        return false;
      }
    }

    function hydrateAsync() {
      if (!asyncAdapter || typeof asyncAdapter.getAsync !== 'function') {
        return Promise.resolve(records.slice());
      }
      return asyncAdapter.getAsync(MISTAKE_STORAGE_KEY_V2).then(function (rawV2) {
        if (rawV2) {
          try {
            var remote = dedupeRecords(JSON.parse(rawV2));
            records = dedupeRecords(records.concat(remote));
          } catch (_e) {}
        } else {
          return asyncAdapter.getAsync(MISTAKE_STORAGE_KEY).then(function (rawV1) {
            if (rawV1) {
              try {
                var legacy = dedupeRecords(JSON.parse(rawV1));
                records = dedupeRecords(records.concat(legacy));
                save(records);
              } catch (_e2) {}
            }
          });
        }
      }).then(function () {
        if (asyncAdapter.getBackend) backend = asyncAdapter.getBackend();
        if (asyncAdapter.getLastError) lastWarning = asyncAdapter.getLastError() || '';
        persistent = backend !== 'memory';
        return records.slice();
      });
    }

    // Initialize synchronously from localStorage / cache
    load();

    return {
      isPersistent: function () { return persistent; },
      getBackend: function () { return backend; },
      getWarning: function () { return lastWarning; },
      getAll: function () { return records.map(function (r) { return r.char; }); },
      getRecords: function () { return records.map(function (r) { return Object.assign({}, r); }); },
      add: function (wordOrMeta) {
        var incoming = normalizeRecord(wordOrMeta);
        if (!incoming) return records.map(function (r) { return r.char; });
        var idx = -1;
        for (var i = 0; i < records.length; i++) {
          if (records[i].char === incoming.char) { idx = i; break; }
        }
        if (idx === -1) {
          incoming.wrongCount = Math.max(1, incoming.wrongCount || 1);
          incoming.lastWrongDate = incoming.lastWrongDate || formatLocalDate();
          records.push(incoming);
        } else {
          var existing = records[idx];
          existing.wrongCount = (existing.wrongCount || 1) + 1;
          existing.lastWrongDate = formatLocalDate();
          if (incoming.pinyin) existing.pinyin = incoming.pinyin;
          if (incoming.phrase) existing.phrase = incoming.phrase;
          if (incoming.prompt) existing.prompt = incoming.prompt;
          if (incoming.audio) existing.audio = incoming.audio;
          if (incoming.volumeId) existing.volumeId = incoming.volumeId;
          if (incoming.volumeLabel) existing.volumeLabel = incoming.volumeLabel;
          if (incoming.lessonId) existing.lessonId = incoming.lessonId;
          if (incoming.lessonTitle) existing.lessonTitle = incoming.lessonTitle;
        }
        save(records);
        return records.map(function (r) { return r.char; });
      },
      remove: function (word) {
        var w = typeof word === 'string' ? word.trim() : '';
        records = records.filter(function (x) { return x.char !== w; });
        save(records);
        return records.map(function (r) { return r.char; });
      },
      clear: function () {
        records = [];
        if (asyncAdapter) {
          if (asyncAdapter.removeAsync) {
            asyncAdapter.removeAsync(MISTAKE_STORAGE_KEY_V2);
            asyncAdapter.removeAsync(MISTAKE_STORAGE_KEY);
          } else if (asyncAdapter.removeItemSync) {
            asyncAdapter.removeItemSync(MISTAKE_STORAGE_KEY_V2);
            asyncAdapter.removeItemSync(MISTAKE_STORAGE_KEY);
          }
          return [];
        }
        var s = getStore();
        if (s) {
          try {
            s.removeItem(MISTAKE_STORAGE_KEY_V2);
            s.removeItem(MISTAKE_STORAGE_KEY);
            persistent = true;
          } catch (_e) {
            persistent = false;
          }
        }
        return [];
      },
      reload: load,
      hydrateAsync: hydrateAsync
    };
  }

  function createDictationController(options) {
    var opts = options || {};
    var setTimer = opts.setTimer || setTimeout;
    var clearTimer = opts.clearTimer || clearTimeout;
    var speakItem = opts.speakItem || function (_item, _repeat, _isCurrent, _onDone, onError) {
      onError('未配置音频播放接口');
    };
    var cancelSpeech = opts.cancelSpeech || function () {};
    var onUpdate = opts.onUpdate || function () {};

    var items = [];
    var index = 0;
    var status = 'idle'; // 'idle' | 'playing' | 'paused' | 'finished'
    var statusMessage = '选择课程后点击「开始报听写」';
    var audioError = '';
    var parentManualMode = false;
    var repeatCount = 2;
    var intervalSeconds = 8;
    var playbackToken = 0;
    var activeTimers = [];

    function registerTimer(id) {
      activeTimers.push(id);
      return id;
    }

    function clearAllTimers() {
      while (activeTimers.length > 0) {
        var id = activeTimers.pop();
        clearTimer(id);
      }
    }

    function invalidatePlayback() {
      playbackToken += 1;
      clearAllTimers();
      try { cancelSpeech(); } catch (_e) {}
      return playbackToken;
    }

    function emit() {
      onUpdate(getSnapshot());
    }

    function getDisplayState() {
      var total = items.length;
      if (total === 0) {
        return {
          status: 'idle',
          headline: '暂无听写词',
          progressText: '0 / 0',
          progressPct: 0,
          subText: statusMessage,
          ariaLabel: '暂无听写词',
          revealAnswers: false,
          answers: [],
          parentCurrentItem: null,
          audioError: audioError,
          parentManualMode: parentManualMode
        };
      }

      if (status === 'finished') {
        return {
          status: 'finished',
          headline: '听写完成',
          progressText: '共 ' + total + ' 题 · 已结束',
          progressPct: 100,
          subText: '请家长对照下方答案批改并勾选错词',
          ariaLabel: '听写完成，共 ' + total + ' 题，可查看答案核对',
          revealAnswers: true,
          answers: items.map(function (it, idx) {
            return {
              number: idx + 1,
              char: it.char,
              pinyin: it.pinyin || '',
              phrase: it.phrase || '',
              prompt: it.prompt || ''
            };
          }),
          parentCurrentItem: null,
          audioError: '',
          parentManualMode: parentManualMode
        };
      }

      var curNum = Math.min(index + 1, total);
      var pct = Math.round((curNum / total) * 100);
      var headline = status === 'idle' ? '准备开始' : '第 ' + curNum + ' 题';
      var progressText = '第 ' + curNum + ' / ' + total + ' 题';
      var aria = status === 'idle'
        ? '听写准备就绪，共 ' + total + ' 题'
        : (status === 'paused'
          ? '已暂停，当前第 ' + curNum + ' 题，共 ' + total + ' 题'
          : '正在听写第 ' + curNum + ' 题，共 ' + total + ' 题');

      // IMPORTANT: Never expose word/pinyin/prompt during idle/playing/paused unless parent explicitly toggled parentManualMode.
      return {
        status: status,
        headline: headline,
        progressText: progressText,
        progressPct: pct,
        subText: statusMessage,
        ariaLabel: aria,
        revealAnswers: false,
        answers: [],
        parentCurrentItem: parentManualMode ? items[index] : null,
        audioError: audioError,
        parentManualMode: parentManualMode
      };
    }

    function getSnapshot() {
      return {
        index: index,
        total: items.length,
        status: status,
        repeatCount: repeatCount,
        intervalSeconds: intervalSeconds,
        playbackToken: playbackToken,
        parentManualMode: parentManualMode,
        display: getDisplayState()
      };
    }

    function playCurrent() {
      if (status !== 'playing') return;
      if (items.length === 0) {
        status = 'idle';
        statusMessage = '请先选择课程或输入听写词语';
        emit();
        return;
      }
      if (index >= items.length) {
        finish();
        return;
      }

      var token = invalidatePlayback();
      var item = items[index];
      var curRepeat = repeatCount;
      var curInterval = intervalSeconds;
      audioError = '';

      if (parentManualMode) {
        statusMessage = '家长手动报读模式：请看下方提示报读，写完后点击「下一题」';
        emit();
        return;
      }

      statusMessage = '正在朗读第 ' + (index + 1) + ' 题（读 ' + curRepeat + ' 遍）...';
      emit();

      var isCurrent = function () {
        return token === playbackToken && status === 'playing';
      };

      speakItem(
        item,
        curRepeat,
        isCurrent,
        function onDone() {
          if (!isCurrent()) return;
          if (curInterval > 0) {
            if (index >= items.length - 1) {
              statusMessage = '最后一题朗读完成，' + curInterval + ' 秒后自动结束并显示答案...';
              emit();
              var endTid = registerTimer(setTimer(function () {
                if (!isCurrent()) return;
                finish();
              }, curInterval * 1000));
              return endTid;
            }
            statusMessage = '书写等待中（' + curInterval + ' 秒后自动下一题）...';
            emit();
            registerTimer(setTimer(function () {
              if (!isCurrent()) return;
              index += 1;
              playCurrent();
            }, curInterval * 1000));
          } else {
            // Manual mode (0): NEVER auto-advance
            statusMessage = '手动模式：写完后请点击「下一题」';
            emit();
          }
        },
        function onError(errMsg) {
          if (token !== playbackToken) return;
          // Auto-pause and surface explicit error + parent manual fallback; never skip silently
          invalidatePlayback();
          status = 'paused';
          audioError = errMsg || '音频不可用，已自动暂停';
          statusMessage = audioError;
          emit();
        }
      );
    }

    function setItems(newItems) {
      invalidatePlayback();
      items = Array.isArray(newItems) ? newItems.slice() : [];
      index = 0;
      status = 'idle';
      audioError = '';
      statusMessage = items.length > 0
        ? '共 ' + items.length + ' 题已就绪，点击「开始报听写」'
        : '请输入至少一个词语后再开始听写';
      emit();
    }

    function configure(cfg) {
      if (!cfg) return;
      if (cfg.repeatCount !== undefined) repeatCount = parseRepeatCount(cfg.repeatCount);
      if (cfg.intervalSeconds !== undefined) intervalSeconds = parseIntervalSeconds(cfg.intervalSeconds);
    }

    function start() {
      if (items.length === 0) {
        status = 'idle';
        statusMessage = '请输入至少一个词语后再开始听写';
        emit();
        return;
      }
      if (status === 'finished') {
        index = 0;
      }
      status = 'playing';
      playCurrent();
    }

    function pause() {
      invalidatePlayback();
      if (status === 'playing') {
        status = 'paused';
        statusMessage = '已暂停，点击「继续听写」可重播本题';
        emit();
      }
    }

    function toggle() {
      if (status === 'playing') pause();
      else start();
    }

    function next() {
      if (items.length === 0) return;
      invalidatePlayback();
      if (index < items.length - 1) {
        index += 1;
        if (status === 'playing') {
          playCurrent();
        } else {
          status = status === 'finished' ? 'paused' : status;
          audioError = '';
          statusMessage = '已切换到第 ' + (index + 1) + ' 题';
          emit();
        }
      } else {
        finish();
      }
    }

    function prev() {
      if (items.length === 0) return;
      invalidatePlayback();
      if (index > 0) {
        index -= 1;
      }
      if (status === 'playing') {
        playCurrent();
      } else {
        status = status === 'finished' ? 'paused' : status;
        audioError = '';
        statusMessage = '已切换到第 ' + (index + 1) + ' 题';
        emit();
      }
    }

    function replay() {
      if (items.length === 0) return;
      status = 'playing';
      playCurrent();
    }

    function finish() {
      invalidatePlayback();
      if (items.length === 0) return;
      status = 'finished';
      audioError = '';
      statusMessage = '听写已结束，请核对答案';
      emit();
    }

    function setParentManualMode(enabled) {
      parentManualMode = Boolean(enabled);
      if (parentManualMode) {
        invalidatePlayback();
        audioError = '';
        if (status === 'playing') {
          statusMessage = '家长手动报读模式：请看下方提示报读，写完后点击「下一题」';
        }
      }
      emit();
    }

    function cancel() {
      invalidatePlayback();
    }

    return {
      setItems: setItems,
      configure: configure,
      start: start,
      pause: pause,
      toggle: toggle,
      next: next,
      prev: prev,
      replay: replay,
      finish: finish,
      cancel: cancel,
      setParentManualMode: setParentManualMode,
      getDisplayState: getDisplayState,
      getSnapshot: getSnapshot,
      getItems: function () { return items.slice(); }
    };
  }

  return {
    MISTAKE_STORAGE_KEY: MISTAKE_STORAGE_KEY,
    MISTAKE_STORAGE_KEY_V2: MISTAKE_STORAGE_KEY_V2,
    formatLocalDate: formatLocalDate,
    parseIntervalSeconds: parseIntervalSeconds,
    parseRepeatCount: parseRepeatCount,
    parseCustomDictationWords: parseCustomDictationWords,
    createMistakeStore: createMistakeStore,
    createDictationController: createDictationController
  };
});
