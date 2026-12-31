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

  function createMistakeStore(storage) {
    var memoryList = [];
    var persistent = true;

    function getStore() {
      if (storage !== undefined) return storage;
      try {
        return typeof window !== 'undefined' ? window.localStorage : null;
      } catch (_e) {
        return null;
      }
    }

    function dedupe(arr) {
      var seen = new Set();
      var out = [];
      (Array.isArray(arr) ? arr : []).forEach(function (item) {
        var key = typeof item === 'string' ? item.trim() : (item && item.char ? String(item.char).trim() : '');
        if (!key || seen.has(key)) return;
        seen.add(key);
        out.push(key);
      });
      return out;
    }

    function load() {
      var s = getStore();
      if (!s) {
        persistent = false;
        return memoryList.slice();
      }
      try {
        var raw = s.getItem(MISTAKE_STORAGE_KEY);
        if (!raw) {
          memoryList = [];
          return [];
        }
        var parsed = JSON.parse(raw);
        memoryList = dedupe(parsed);
        persistent = true;
        return memoryList.slice();
      } catch (_e) {
        persistent = false;
        return memoryList.slice();
      }
    }

    function save(list) {
      memoryList = dedupe(list);
      var s = getStore();
      if (!s) {
        persistent = false;
        return false;
      }
      try {
        s.setItem(MISTAKE_STORAGE_KEY, JSON.stringify(memoryList));
        persistent = true;
        return true;
      } catch (_e) {
        persistent = false;
        return false;
      }
    }

    // Initialize from storage
    load();

    return {
      isPersistent: function () { return persistent; },
      getAll: function () { return memoryList.slice(); },
      add: function (word) {
        var w = typeof word === 'string' ? word.trim() : '';
        if (!w) return memoryList.slice();
        if (memoryList.indexOf(w) === -1) {
          memoryList.push(w);
          save(memoryList);
        }
        return memoryList.slice();
      },
      remove: function (word) {
        var w = typeof word === 'string' ? word.trim() : '';
        memoryList = memoryList.filter(function (x) { return x !== w; });
        save(memoryList);
        return memoryList.slice();
      },
      clear: function () {
        memoryList = [];
        var s = getStore();
        if (s) {
          try {
            s.removeItem(MISTAKE_STORAGE_KEY);
            persistent = true;
          } catch (_e) {
            persistent = false;
          }
        }
        return [];
      },
      reload: load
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
    parseIntervalSeconds: parseIntervalSeconds,
    parseRepeatCount: parseRepeatCount,
    parseCustomDictationWords: parseCustomDictationWords,
    createMistakeStore: createMistakeStore,
    createDictationController: createDictationController
  };
});
