/**
 * 小学生家长减负工作台 · 小红书小工具生态适配桥接层 (ES2017 / Chrome 61 兼容)
 * - 存储适配：小红书环境下优先使用 window.xhs.miniTool.getStorage / setStorage / removeStorage
 *   （兼容 Promise 与回调式 API），异常或低版本自动兜底 localStorage -> 内存，绝不静默丢数据。
 * - 免费内置 AI：window.xhs.AI 生成 60~100 字适龄错字情景小短文；非小红书环境优雅降级提示，0 外网请求。
 * - 轻量赞赏：window.xhs.miniTool.rewardAuthor，仅在小红书环境且接口可用时展示。
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.XhsBridge = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  var FALLBACK_AI_MSG = '该功能在小红书小工具内免费可用';

  function getWin(customWin) {
    if (customWin !== undefined) return customWin;
    return typeof window !== 'undefined' ? window : null;
  }

  function getXhs(customWin) {
    var w = getWin(customWin);
    return w && w.xhs ? w.xhs : null;
  }

  function getMiniTool(customWin) {
    var x = getXhs(customWin);
    return x && x.miniTool ? x.miniTool : null;
  }

  function isXhsEnv(customWin) {
    return Boolean(getXhs(customWin));
  }

  function hasXhsStorage(customWin) {
    var mt = getMiniTool(customWin);
    return Boolean(mt && typeof mt.getStorage === 'function' && typeof mt.setStorage === 'function');
  }

  function hasXhsAI(customWin) {
    var x = getXhs(customWin);
    if (!x || !x.AI) return false;
    return (
      typeof x.AI === 'function' ||
      typeof x.AI.generateText === 'function' ||
      typeof x.AI.chat === 'function' ||
      typeof x.AI.completions === 'function'
    );
  }

  function hasReward(customWin) {
    var mt = getMiniTool(customWin);
    return Boolean(mt && typeof mt.rewardAuthor === 'function');
  }

  function callMaybeCallback(fn, arg, isRead) {
    return new Promise(function (resolve, reject) {
      var settled = false;
      function doneOk(val) {
        if (settled) return;
        settled = true;
        resolve(val);
      }
      function doneErr(err) {
        if (settled) return;
        settled = true;
        reject(err || new Error('xhs api failed'));
      }
      try {
        var payload = Object.assign({}, arg, {
          success: function (res) {
            if (isRead && res && Object.prototype.hasOwnProperty.call(res, 'data')) {
              doneOk(res.data);
            } else {
              doneOk(res);
            }
          },
          fail: function (err) {
            doneErr(err);
          }
        });
        var ret = fn(payload);
        if (ret && typeof ret.then === 'function') {
          ret.then(function (res) {
            if (isRead && res && typeof res === 'object' && Object.prototype.hasOwnProperty.call(res, 'data')) {
              doneOk(res.data);
            } else {
              doneOk(res);
            }
          }, doneErr);
        } else if (fn.length === 0) {
          doneOk(ret);
        }
      } catch (e) {
        doneErr(e);
      }
    });
  }

  /**
   * 创建自适应存储适配器：
   * xhs.miniTool.getStorage/setStorage -> localStorage -> 内存（并上报 backend 与 warnings）
   */
  function createStorageAdapter(options) {
    var opts = options || {};
    var win = getWin(opts.win);
    var local = opts.localStorage !== undefined
      ? opts.localStorage
      : (function () {
          try { return win ? win.localStorage : null; } catch (_e) { return null; }
        })();

    var hasXhs = hasXhsStorage(win);
    var lastError = '';
    var activeBackend = hasXhs ? 'xhs' : (local ? 'localStorage' : 'memory');

    function readLocal(key) {
      if (!local) return null;
      try {
        return local.getItem(key);
      } catch (e) {
        lastError = e && e.message ? e.message : 'localStorage 读取失败';
        return null;
      }
    }

    function writeLocal(key, val) {
      if (!local) return false;
      try {
        local.setItem(key, val);
        return true;
      } catch (e) {
        lastError = e && e.message ? e.message : 'localStorage 写入失败';
        return false;
      }
    }

    function removeLocal(key) {
      if (!local) return false;
      try {
        local.removeItem(key);
        return true;
      } catch (_e) {
        return false;
      }
    }

    function getAsync(key) {
      var mt = getMiniTool(win);
      if (mt && typeof mt.getStorage === 'function') {
        return callMaybeCallback(mt.getStorage.bind(mt), { key: key }, true).then(
          function (data) {
            activeBackend = 'xhs';
            if (data === undefined || data === null || data === '') {
              return readLocal(key);
            }
            return typeof data === 'string' ? data : JSON.stringify(data);
          },
          function (err) {
            lastError = '小红书存储读取失败，已切换本地兜底：' + (err && err.message ? err.message : '');
            var lv = readLocal(key);
            activeBackend = local ? 'localStorage' : 'memory';
            return lv;
          }
        );
      }
      return Promise.resolve(readLocal(key));
    }

    function setAsync(key, valueStr) {
      // Write-through to localStorage if available so synchronous reload never drops data
      var localOk = writeLocal(key, valueStr);
      var mt = getMiniTool(win);
      if (mt && typeof mt.setStorage === 'function') {
        return callMaybeCallback(mt.setStorage.bind(mt), { key: key, data: valueStr }, false).then(
          function () {
            activeBackend = 'xhs';
            lastError = '';
            return { ok: true, backend: 'xhs' };
          },
          function (err) {
            lastError = '小红书存储写入失败' + (localOk ? '，已暂存本地备份' : '，当前仅内存有效') + '：' + (err && err.message ? err.message : '');
            activeBackend = localOk ? 'localStorage' : 'memory';
            return { ok: localOk, backend: activeBackend, warning: lastError };
          }
        );
      }
      activeBackend = localOk ? 'localStorage' : 'memory';
      return Promise.resolve({ ok: localOk, backend: activeBackend, warning: localOk ? '' : '当前存储不可用，错字仅在本次页面有效' });
    }

    function removeAsync(key) {
      removeLocal(key);
      var mt = getMiniTool(win);
      if (mt && typeof mt.removeStorage === 'function') {
        return callMaybeCallback(mt.removeStorage.bind(mt), { key: key }, false).then(
          function () { return { ok: true }; },
          function () { return { ok: false }; }
        );
      }
      return Promise.resolve({ ok: true });
    }

    return {
      getBackend: function () { return activeBackend; },
      getLastError: function () { return lastError; },
      isXhs: function () { return hasXhs; },
      getItemSync: readLocal,
      setItemSync: writeLocal,
      removeItemSync: removeLocal,
      getAsync: getAsync,
      setAsync: setAsync,
      removeAsync: removeAsync
    };
  }

  function extractAiText(res) {
    if (typeof res === 'string') return res.trim();
    if (!res || typeof res !== 'object') return '';
    if (typeof res.text === 'string') return res.text.trim();
    if (typeof res.content === 'string') return res.content.trim();
    if (typeof res.result === 'string') return res.result.trim();
    if (res.data && typeof res.data === 'string') return res.data.trim();
    if (res.data && typeof res.data.text === 'string') return res.data.text.trim();
    if (Array.isArray(res.choices) && res.choices[0]) {
      var c = res.choices[0];
      if (typeof c.text === 'string') return c.text.trim();
      if (c.message && typeof c.message.content === 'string') return c.message.content.trim();
    }
    return '';
  }

  /**
   * 调用小红书官方免费内置 AI（window.xhs.AI）生成 60–100 字适龄情景小短文。
   * 仅作亲子朗读/情景听写辅助，不承诺提分或替代教学；非小红书环境优雅降级。
   */
  function generateMistakeStory(rawWords, customWin) {
    var words = (Array.isArray(rawWords) ? rawWords : [])
      .map(function (w) { return typeof w === 'string' ? w.trim() : (w && w.char ? String(w.char).trim() : ''); })
      .filter(Boolean);
    var uniq = [];
    words.forEach(function (w) { if (uniq.indexOf(w) === -1) uniq.push(w); });

    if (uniq.length < 3) {
      return Promise.resolve({
        ok: false,
        reason: 'too_few',
        message: '请至少保留 3 个错字（建议 3–8 个），再生成情景小短文。'
      });
    }
    var picked = uniq.slice(0, 8);
    if (!hasXhsAI(customWin)) {
      return Promise.resolve({
        ok: false,
        reason: 'unavailable',
        message: FALLBACK_AI_MSG
      });
    }

    var prompt = '请用以下小学阶段汉字编一段 60 到 100 字、积极温暖、适合家长带孩子朗读或情景听写的小短文，必须包含这些字并尽量自然通顺：' +
      picked.join('、') + '。只输出短文正文，不要加标题或解释。';

    var x = getXhs(customWin);
    var ai = x.AI;
    var req;
    try {
      if (typeof ai.generateText === 'function') {
        req = ai.generateText({ prompt: prompt, maxTokens: 200 });
      } else if (typeof ai.chat === 'function') {
        req = ai.chat({ messages: [{ role: 'user', content: prompt }] });
      } else if (typeof ai.completions === 'function') {
        req = ai.completions({ prompt: prompt });
      } else if (typeof ai === 'function') {
        req = ai({ prompt: prompt });
      }
    } catch (e) {
      return Promise.resolve({
        ok: false,
        reason: 'error',
        message: FALLBACK_AI_MSG + '（当前调用失败，请稍后重试）'
      });
    }

    return Promise.resolve(req).then(
      function (res) {
        var text = extractAiText(res);
        if (!text) {
          return {
            ok: false,
            reason: 'empty',
            message: '暂未生成短文内容，请稍后再试。'
          };
        }
        return {
          ok: true,
          words: picked,
          story: text,
          note: '本短文由小红书内置免费 AI 生成，仅供亲子朗读与情景听写参考，不能替代课堂教学。'
        };
      },
      function () {
        return {
          ok: false,
          reason: 'error',
          message: FALLBACK_AI_MSG + '（接口暂不可用，请稍后重试）'
        };
      }
    );
  }

  function triggerReward(customWin) {
    var mt = getMiniTool(customWin);
    if (!mt || typeof mt.rewardAuthor !== 'function') {
      return Promise.resolve({ ok: false, message: '当前环境不支持赞赏功能' });
    }
    return callMaybeCallback(mt.rewardAuthor.bind(mt), {}, false).then(
      function () { return { ok: true }; },
      function () { return { ok: false, message: '赞赏已取消或暂不可用' }; }
    );
  }

  return {
    FALLBACK_AI_MSG: FALLBACK_AI_MSG,
    isXhsEnv: isXhsEnv,
    hasXhsStorage: hasXhsStorage,
    hasXhsAI: hasXhsAI,
    hasReward: hasReward,
    createStorageAdapter: createStorageAdapter,
    generateMistakeStory: generateMistakeStory,
    triggerReward: triggerReward
  };
});
