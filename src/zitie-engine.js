/**
 * 小学生家长减负工作台 · 字帖解析与分页引擎
 * - 完整保留全部输入汉字，绝不静默截断前 10 个字
 * - 输入为空时返回空数组，禁止用默认字替代
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.ZitieEngine = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  var CELLS_PER_ROW = 7;
  var ROWS_PER_PAGE = 10;

  function parseCustomChars(rawText) {
    var text = typeof rawText === 'string' ? rawText.trim() : '';
    if (!text) return [];
    var matches = text.match(/[\u3400-\u4dbf\u4e00-\u9fff]/g);
    if (!matches || matches.length === 0) return [];
    return matches.map(function (ch) {
      return {
        char: ch,
        pinyin: '',
        phrase: '',
        prompt: '',
        audio: ''
      };
    });
  }

  function paginateItems(items, rowsPerPage) {
    var perPage = Number.isInteger(rowsPerPage) && rowsPerPage > 0 ? rowsPerPage : ROWS_PER_PAGE;
    var list = Array.isArray(items) ? items : [];
    if (list.length === 0) return [];
    var pages = [];
    for (var i = 0; i < list.length; i += perPage) {
      pages.push(list.slice(i, i + perPage));
    }
    return pages;
  }

  return {
    CELLS_PER_ROW: CELLS_PER_ROW,
    ROWS_PER_PAGE: ROWS_PER_PAGE,
    parseCustomChars: parseCustomChars,
    paginateItems: paginateItems
  };
});
