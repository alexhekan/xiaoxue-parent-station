/**
 * 小学生家长减负工作台 · 口算题生成与校验引擎
 * - 严格按题型约束生成操作数、中间结果与最终答案
 * - 除数绝不为 0，要求整除的题保证整除
 * - 使用洗牌袋/去重集合尽量减少重复题
 * - 未知题型明确抛错，禁止静默回退
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.MathEngine = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  var MATH_TYPES = [
    {
      id: '1-add-10',
      group: '一年级',
      label: '10以内加减法',
      desc: '和不超过10、被减数不超过10、结果为正整数',
      columns: 4
    },
    {
      id: '1-add-20',
      group: '一年级',
      label: '20以内进位加法 & 退位减法',
      desc: '每道加法必进位（凑十法），每道减法必退位（破十法）',
      columns: 4
    },
    {
      id: '1-mix-20',
      group: '一年级',
      label: '20以内连加连减混合',
      desc: '三数加减混合，中间步骤与最终结果均在 0~20 内',
      columns: 3
    },
    {
      id: '2-add-100',
      group: '二年级',
      label: '100以内两位数加减法 (无进退位)',
      desc: '两位数与两位数加减，个位与十位均不发生进退位',
      columns: 4
    },
    {
      id: '2-add-100-carry',
      group: '二年级',
      label: '100以内两位数加减 (进退位强攻)',
      desc: '两位数加减，每道加法个位满10进位，每道减法个位退位',
      columns: 4
    },
    {
      id: '2-mult-table',
      group: '二年级',
      label: '表内九九乘法口诀',
      desc: '乘数均在 1~9 范围内',
      columns: 4
    },
    {
      id: '2-div-table',
      group: '二年级',
      label: '表内除法练习',
      desc: '除数 2~9，商 1~9，保证完全整除且除数不为 0',
      columns: 4
    },
    {
      id: '3-mult-2x1',
      group: '三~四年级',
      label: '两位数乘一位数',
      desc: '两位数 (10~99) 乘一位数 (2~9)',
      columns: 4
    },
    {
      id: '3-div-remain',
      group: '三~四年级',
      label: '有余数除法专项',
      desc: '除数 2~9，商 1~9，余数满足 1 <= 余数 < 除数',
      columns: 4
    },
    {
      id: '4-mix-basic',
      group: '三~四年级',
      label: '加减乘除四则运算 (带括号)',
      desc: '全部含括号；除数不为0且整除；中间结果与答案均为非负整数',
      columns: 3
    }
  ];

  var MATH_TYPE_MAP = {};
  MATH_TYPES.forEach(function (t) {
    MATH_TYPE_MAP[t.id] = t;
  });

  function randInt(min, max, rng) {
    var r = typeof rng === 'function' ? rng() : Math.random();
    return Math.floor(r * (max - min + 1)) + min;
  }

  function shuffle(arr, rng) {
    for (var i = arr.length - 1; i > 0; i--) {
      var r = typeof rng === 'function' ? rng() : Math.random();
      var j = Math.floor(r * (i + 1));
      var tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  function getTypeMeta(type) {
    var meta = MATH_TYPE_MAP[type];
    if (!meta) {
      throw new Error('未知口算题型：' + String(type));
    }
    return meta;
  }

  // Exact pools for smaller finite types ensure zero duplicates up to pool size
  function buildFinitePool(type) {
    var pool = [];
    var a, b, c;
    if (type === '1-add-10') {
      for (a = 1; a <= 9; a++) {
        for (b = 1; b <= 10 - a; b++) {
          pool.push({ expr: a + ' + ' + b, ans: a + b, op: '+' });
        }
      }
      for (a = 2; a <= 10; a++) {
        for (b = 1; b <= a - 1; b++) {
          pool.push({ expr: a + ' - ' + b, ans: a - b, op: '-' });
        }
      }
      return pool;
    }
    if (type === '1-add-20') {
      // Strict carry addition: single-digit + single-digit with sum >= 11 (11..18)
      for (a = 2; a <= 9; a++) {
        for (b = 2; b <= 9; b++) {
          if (a + b >= 11 && a + b <= 18) {
            pool.push({ expr: a + ' + ' + b, ans: a + b, op: '+' });
          }
        }
      }
      // Strict borrow subtraction: 11..18 - single-digit where ones digit < subtrahend
      for (a = 11; a <= 18; a++) {
        for (b = 2; b <= 9; b++) {
          if ((a % 10) < b && a - b >= 2 && a - b <= 9) {
            pool.push({ expr: a + ' - ' + b, ans: a - b, op: '-' });
          }
        }
      }
      return pool;
    }
    if (type === '2-mult-table') {
      for (a = 1; a <= 9; a++) {
        for (b = 1; b <= 9; b++) {
          pool.push({ expr: a + ' × ' + b, ans: a * b, op: '×' });
        }
      }
      return pool;
    }
    if (type === '2-div-table') {
      for (b = 2; b <= 9; b++) {
        for (c = 1; c <= 9; c++) {
          a = b * c;
          pool.push({ expr: a + ' ÷ ' + b, ans: c, op: '÷' });
        }
      }
      return pool;
    }
    return null;
  }

  function createMathItem(type, rng) {
    // Throw explicitly for unknown types
    getTypeMeta(type);

    var a, b, c, d, op, op1, op2, mid, ans, q, r;

    if (type === '1-add-10') {
      op = (rng ? rng() : Math.random()) < 0.5 ? '+' : '-';
      if (op === '+') {
        a = randInt(1, 9, rng);
        b = randInt(1, 10 - a, rng);
        return { expr: a + ' + ' + b, ans: a + b, op: '+' };
      }
      a = randInt(2, 10, rng);
      b = randInt(1, a - 1, rng);
      return { expr: a + ' - ' + b, ans: a - b, op: '-' };
    }

    if (type === '1-add-20') {
      op = (rng ? rng() : Math.random()) < 0.5 ? '+' : '-';
      if (op === '+') {
        a = randInt(2, 9, rng);
        b = randInt(11 - a, 9, rng);
        return { expr: a + ' + ' + b, ans: a + b, op: '+' };
      }
      // Strict borrow: a ∈ [11, 18], b ∈ [(a%10)+1, 9]
      a = randInt(11, 18, rng);
      b = randInt((a % 10) + 1, 9, rng);
      return { expr: a + ' - ' + b, ans: a - b, op: '-' };
    }

    if (type === '1-mix-20') {
      for (var tries = 0; tries < 200; tries++) {
        a = randInt(1, 18, rng);
        b = randInt(1, 10, rng);
        c = randInt(1, 10, rng);
        op1 = (rng ? rng() : Math.random()) < 0.5 ? '+' : '-';
        op2 = (rng ? rng() : Math.random()) < 0.5 ? '+' : '-';
        mid = op1 === '+' ? a + b : a - b;
        if (mid < 0 || mid > 20) continue;
        ans = op2 === '+' ? mid + c : mid - c;
        if (ans < 0 || ans > 20) continue;
        return { expr: a + ' ' + op1 + ' ' + b + ' ' + op2 + ' ' + c, ans: ans, op: 'mix' };
      }
      return { expr: '8 + 5 - 4', ans: 9, op: 'mix' };
    }

    if (type === '2-add-100') {
      // Strictly two-digit ± two-digit with NO carry and NO borrow
      op = (rng ? rng() : Math.random()) < 0.5 ? '+' : '-';
      for (var t2 = 0; t2 < 300; t2++) {
        if (op === '+') {
          var aT = randInt(1, 8, rng);
          var aO = randInt(0, 9, rng);
          var bT = randInt(1, 9 - aT, rng);
          var bO = randInt(0, 9 - aO, rng);
          a = aT * 10 + aO;
          b = bT * 10 + bO;
          if (a + b <= 99) {
            return { expr: a + ' + ' + b, ans: a + b, op: '+' };
          }
        } else {
          var sAT = randInt(2, 9, rng);
          var sAO = randInt(0, 9, rng);
          var sBT = randInt(1, sAT - 1, rng);
          var sBO = randInt(0, sAO, rng);
          a = sAT * 10 + sAO;
          b = sBT * 10 + sBO;
          if (a - b >= 1) {
            return { expr: a + ' - ' + b, ans: a - b, op: '-' };
          }
        }
      }
      return { expr: '23 + 14', ans: 37, op: '+' };
    }

    if (type === '2-add-100-carry') {
      // Strictly two-digit ± two-digit WITH carry (ones sum >= 10) or borrow (a%10 < b%10)
      op = (rng ? rng() : Math.random()) < 0.5 ? '+' : '-';
      for (var t3 = 0; t3 < 400; t3++) {
        if (op === '+') {
          var caT = randInt(1, 8, rng);
          var caO = randInt(1, 9, rng);
          var maxBT = 9 - caT - 1; // sum of tens + carry <= 9 (so result <= 99 or 100)
          if (maxBT < 1) continue;
          var cbT = randInt(1, maxBT, rng);
          var cbO = randInt(10 - caO, 9, rng);
          a = caT * 10 + caO;
          b = cbT * 10 + cbO;
          if (a >= 11 && b >= 11 && a + b <= 100 && (a % 10) + (b % 10) >= 10) {
            return { expr: a + ' + ' + b, ans: a + b, op: '+' };
          }
        } else {
          var saT = randInt(3, 9, rng);
          var saO = randInt(0, 8, rng);
          var sbT = randInt(1, saT - 2, rng);
          var sbO = randInt(saO + 1, 9, rng);
          a = saT * 10 + saO;
          b = sbT * 10 + sbO;
          if (a >= 20 && b >= 11 && a - b >= 1 && (a % 10) < (b % 10)) {
            return { expr: a + ' - ' + b, ans: a - b, op: '-' };
          }
        }
      }
      return { expr: '28 + 35', ans: 63, op: '+' };
    }

    if (type === '2-mult-table') {
      a = randInt(1, 9, rng);
      b = randInt(1, 9, rng);
      return { expr: a + ' × ' + b, ans: a * b, op: '×' };
    }

    if (type === '2-div-table') {
      b = randInt(2, 9, rng);
      ans = randInt(1, 9, rng);
      a = b * ans;
      return { expr: a + ' ÷ ' + b, ans: ans, op: '÷' };
    }

    if (type === '3-mult-2x1') {
      a = randInt(10, 99, rng);
      b = randInt(2, 9, rng);
      return { expr: a + ' × ' + b, ans: a * b, op: '×' };
    }

    if (type === '3-div-remain') {
      b = randInt(2, 9, rng);
      q = randInt(1, 9, rng);
      r = randInt(1, b - 1, rng);
      a = b * q + r;
      return { expr: a + ' ÷ ' + b, ans: q + '余' + r, op: '÷r' };
    }

    if (type === '4-mix-basic') {
      // All patterns include parentheses, exact division, non-negative integer intermediates & answer <= 500
      for (var t4 = 0; t4 < 400; t4++) {
        var pattern = randInt(0, 7, rng);
        if (pattern === 0) {
          // (a + b) × c
          a = randInt(2, 30, rng);
          b = randInt(2, 30, rng);
          c = randInt(2, 9, rng);
          mid = a + b;
          ans = mid * c;
          if (ans <= 500) return { expr: '(' + a + ' + ' + b + ') × ' + c, ans: ans, op: 'mix4' };
        } else if (pattern === 1) {
          // (a - b) × c
          b = randInt(2, 30, rng);
          mid = randInt(2, 40, rng);
          a = b + mid;
          c = randInt(2, 9, rng);
          ans = mid * c;
          if (a <= 99 && ans <= 500) return { expr: '(' + a + ' - ' + b + ') × ' + c, ans: ans, op: 'mix4' };
        } else if (pattern === 2) {
          // c × (a + b)
          a = randInt(2, 30, rng);
          b = randInt(2, 30, rng);
          c = randInt(2, 9, rng);
          mid = a + b;
          ans = c * mid;
          if (ans <= 500) return { expr: c + ' × (' + a + ' + ' + b + ')', ans: ans, op: 'mix4' };
        } else if (pattern === 3) {
          // c × (a - b)
          b = randInt(2, 30, rng);
          mid = randInt(2, 40, rng);
          a = b + mid;
          c = randInt(2, 9, rng);
          ans = c * mid;
          if (a <= 99 && ans <= 500) return { expr: c + ' × (' + a + ' - ' + b + ')', ans: ans, op: 'mix4' };
        } else if (pattern === 4) {
          // (a + b) ÷ c (exact)
          c = randInt(2, 9, rng);
          ans = randInt(2, 20, rng);
          mid = c * ans;
          if (mid < 4 || mid > 180) continue;
          a = randInt(1, mid - 1, rng);
          b = mid - a;
          if (a <= 99 && b <= 99) {
            return { expr: '(' + a + ' + ' + b + ') ÷ ' + c, ans: ans, op: 'mix4' };
          }
        } else if (pattern === 5) {
          // (a - b) ÷ c (exact)
          c = randInt(2, 9, rng);
          ans = randInt(2, 12, rng);
          mid = c * ans;
          b = randInt(1, 50, rng);
          a = b + mid;
          if (a <= 150) {
            return { expr: '(' + a + ' - ' + b + ') ÷ ' + c, ans: ans, op: 'mix4' };
          }
        } else if (pattern === 6) {
          // d - (a + b)
          a = randInt(10, 60, rng);
          b = randInt(10, 60, rng);
          mid = a + b;
          if (mid > 120) continue;
          d = randInt(mid + 1, Math.min(200, mid + 80), rng);
          ans = d - mid;
          return { expr: d + ' - (' + a + ' + ' + b + ')', ans: ans, op: 'mix4' };
        } else {
          // d - (a - b)
          b = randInt(5, 45, rng);
          mid = randInt(5, 60, rng);
          a = b + mid;
          if (a > 100) continue;
          d = randInt(mid + 1, Math.min(200, mid + 90), rng);
          ans = d - mid;
          return { expr: d + ' - (' + a + ' - ' + b + ')', ans: ans, op: 'mix4' };
        }
      }
      return { expr: '(12 + 8) × 3', ans: 60, op: 'mix4' };
    }

    throw new Error('未实现的口算题型：' + type);
  }

  function generateMathSet(type, count, rng) {
    getTypeMeta(type);
    var n = Number.parseInt(count, 10);
    if (!Number.isFinite(n) || n <= 0) {
      throw new Error('无效的题目数量：' + String(count));
    }

    var results = [];
    var finitePool = buildFinitePool(type);
    if (finitePool) {
      // Balance '+' and '-' when pool has both ops (e.g., 1-add-10, 1-add-20)
      var hasAdd = finitePool.some(function (x) { return x.op === '+'; });
      var hasSub = finitePool.some(function (x) { return x.op === '-'; });
      var bag = [];
      if (hasAdd && hasSub) {
        var adds = shuffle(finitePool.filter(function (x) { return x.op === '+'; }), rng);
        var subs = shuffle(finitePool.filter(function (x) { return x.op === '-'; }), rng);
        var ai = 0, si = 0;
        while (ai < adds.length || si < subs.length) {
          if (ai < adds.length) bag.push(adds[ai++]);
          if (si < subs.length) bag.push(subs[si++]);
        }
        // Shuffle slightly inside chunks? Interleaved adds/subs already guarantees ~50/50 split!
      } else {
        bag = shuffle(finitePool.slice(), rng);
      }

      while (results.length < n) {
        if (bag.length === 0) {
          bag = shuffle(finitePool.slice(), rng);
        }
        results.push(bag.shift());
      }
      return results.map(function (item) {
        return { expr: item.expr, ans: item.ans, type: type };
      });
    }

    // Large / open-ended types: deduplicate aggressively with seen Set
    var seen = new Set();
    var maxAttempts = n * 40;
    var attempts = 0;
    while (results.length < n && attempts < maxAttempts) {
      attempts++;
      var candidate = createMathItem(type, rng);
      if (seen.has(candidate.expr)) continue;
      seen.add(candidate.expr);
      results.push({ expr: candidate.expr, ans: candidate.ans, type: type });
    }
    while (results.length < n) {
      var fallback = createMathItem(type, rng);
      results.push({ expr: fallback.expr, ans: fallback.ans, type: type });
    }
    return results;
  }

  return {
    MATH_TYPES: MATH_TYPES,
    getTypeMeta: getTypeMeta,
    createMathItem: createMathItem,
    generateMathSet: generateMathSet
  };
});
