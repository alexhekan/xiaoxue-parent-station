/**
 * 小学生家长减负工作台 · 高清 A4 纵向 PNG 图片导出引擎 (200 DPI, 1654 × 2339 px)
 * - 纯本地 HTML5 Canvas 绘制，0 外部网络请求，适配小红书 App 沙箱长按保存到相册直接打印
 * - 统一使用本地 ParentStationKai 字体，确保与网页和 PDF 字形一致
 * - 兼容 ES2017 / Chrome 61
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.ImageExporter = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  var A4_W = 1654; // 210mm @ 200 DPI
  var A4_H = 2339; // 297mm @ 200 DPI
  var MARGIN_X = 100;
  var MARGIN_TOP = 96;
  var MARGIN_BOTTOM = 92;
  var FONT_FAMILY = "'ParentStationKai', 'KaiTi', 'STKaiti', sans-serif";

  function assertSupportedChars(texts) {
    var charset = (typeof window !== 'undefined' && window.FontCharset) || (typeof globalThis !== 'undefined' && globalThis.FontCharset);
    if (!charset || typeof charset.findMissing !== 'function') return;
    var combined = Array.isArray(texts) ? texts.join('') : String(texts || '');
    var missing = charset.findMissing(combined);
    if (missing.length > 0) {
      var preview = missing.slice(0, 12).join('、') + (missing.length > 12 ? ' 等共 ' + missing.length + ' 字' : '');
      throw new Error('当前离线楷体字库不包含以下字符，无法安全生成高清图片（避免缺字）：' + preview + '。请更换这些字符或使用「浏览器打印」。');
    }
  }

  function createCanvas(customFactory) {
    if (typeof customFactory === 'function') return customFactory(A4_W, A4_H);
    if (typeof document === 'undefined') {
      throw new Error('当前环境不支持 Canvas 绘图，请在浏览器中打开生成高清图片。');
    }
    var c = document.createElement('canvas');
    c.width = A4_W;
    c.height = A4_H;
    return c;
  }

  function ensureFontReady() {
    if (typeof document !== 'undefined' && document.fonts && document.fonts.ready) {
      return document.fonts.ready.catch(function () {});
    }
    return Promise.resolve();
  }

  function drawHeader(ctx, title, subtitle, rightLines) {
    ctx.save();
    ctx.textBaseline = 'top';
    var yTitle = MARGIN_TOP;

    // Row 1: full-width title so long titles never collide with right-side meta fields
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 42px ' + FONT_FAMILY;
    var maxTitleW = A4_W - MARGIN_X * 2;
    var titleSize = 42;
    while (titleSize > 28 && ctx.measureText(title).width > maxTitleW) {
      titleSize -= 2;
      ctx.font = 'bold ' + titleSize + 'px ' + FONT_FAMILY;
    }
    ctx.fillText(title, MARGIN_X, yTitle);

    // Row 2: subtitle (left) and rightLines (right), clearly separated below title
    var yRow2 = yTitle + titleSize + 18;
    if (subtitle) {
      ctx.fillStyle = '#64748b';
      ctx.font = '24px ' + FONT_FAMILY;
      ctx.fillText(subtitle, MARGIN_X, yRow2);
    }

    var rightBottom = yRow2 + 28;
    if (Array.isArray(rightLines) && rightLines.length > 0) {
      ctx.fillStyle = '#334155';
      ctx.font = '24px ' + FONT_FAMILY;
      ctx.textAlign = 'right';
      rightLines.forEach(function (line, i) {
        ctx.fillText(line, A4_W - MARGIN_X, yRow2 + i * 32);
      });
      rightBottom = yRow2 + (rightLines.length - 1) * 32 + 28;
      ctx.textAlign = 'left';
    }

    var lineY = Math.max(yRow2 + 34, rightBottom) + 12;
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(MARGIN_X, lineY);
    ctx.lineTo(A4_W - MARGIN_X, lineY);
    ctx.stroke();
    ctx.restore();
    return lineY;
  }

  function drawFooter(ctx, leftText, pageNum, totalPages) {
    ctx.save();
    var yLine = A4_H - MARGIN_BOTTOM - 38;
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(MARGIN_X, yLine);
    ctx.lineTo(A4_W - MARGIN_X, yLine);
    ctx.stroke();

    ctx.textBaseline = 'top';
    ctx.fillStyle = '#64748b';
    ctx.font = '22px ' + FONT_FAMILY;
    ctx.fillText(leftText, MARGIN_X, yLine + 14);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#475569';
    ctx.fillText('第 ' + pageNum + ' / ' + totalPages + ' 页', A4_W - MARGIN_X, yLine + 14);
    ctx.restore();
  }

  function paginate(arr, perPage) {
    var list = Array.isArray(arr) ? arr : [];
    var size = Math.max(1, perPage || 10);
    var pages = [];
    for (var i = 0; i < list.length; i += size) {
      pages.push(list.slice(i, i + size));
    }
    return pages;
  }

  function canvasToResult(canvas, filename, pageNum, totalPages) {
    var dataUrl = canvas.toDataURL('image/png');
    return {
      width: canvas.width,
      height: canvas.height,
      pageNum: pageNum,
      totalPages: totalPages,
      filename: filename,
      dataUrl: dataUrl
    };
  }

  function exportZitieImages(params) {
    var opts = params || {};
    var items = Array.isArray(opts.items) ? opts.items : [];
    if (items.length === 0) {
      return Promise.reject(new Error('没有可导出的汉字，请先选择课程或输入汉字。'));
    }
    var gridType = opts.gridType === 'tian' ? 'tian' : 'mi';
    var mode = opts.mode || 'trace-half';
    var title = opts.title || '小学语文生字练字帖';
    var subtitle = opts.subtitle || '规范汉字书写训练';
    var cellsPerRow = 7;
    var rowsPerPage = 10;
    var pages = paginate(items, rowsPerPage);

    try {
      assertSupportedChars(
        [title, subtitle].concat(items.map(function (it) { return (it.char || '') + (it.pinyin || ''); }))
      );
    } catch (err) {
      return Promise.reject(err);
    }

    return ensureFontReady().then(function () {
      var results = [];
      var labelW = 190;
      var cellGap = 16;
      var availGridW = (A4_W - MARGIN_X * 2) - labelW - cellGap * (cellsPerRow - 1);
      var cellSize = Math.min(156, Math.floor(availGridW / cellsPerRow)); // square

      for (var pIdx = 0; pIdx < pages.length; pIdx++) {
        var canvas = createCanvas(opts.canvasFactory);
        var ctx = canvas.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, A4_W, A4_H);

        var headerBottom = drawHeader(ctx, title, subtitle, [
          '班级：_______  姓名：_______',
          '日期：_______  共 ' + items.length + ' 字'
        ]);

        var pageItems = pages[pIdx];
        var usableH = (A4_H - MARGIN_BOTTOM - 54) - (headerBottom + 36);
        var rowStep = Math.min(186, Math.floor(usableH / rowsPerPage));
        var startY = headerBottom + 36;

        for (var r = 0; r < pageItems.length; r++) {
          var it = pageItems[r];
          var boxY = startY + r * rowStep;

          // Left pinyin + exemplar
          ctx.save();
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          var labelCenterX = MARGIN_X + (labelW - 22) / 2;
          if (it.pinyin) {
            ctx.fillStyle = '#be123c';
            ctx.font = '28px ' + FONT_FAMILY;
            ctx.fillText(it.pinyin, labelCenterX, boxY + 28);
          }
          ctx.fillStyle = '#0f172a';
          ctx.font = '76px ' + FONT_FAMILY;
          ctx.fillText(it.char, labelCenterX, boxY + (it.pinyin ? cellSize * 0.62 : cellSize * 0.5));
          ctx.restore();

          for (var c = 0; c < cellsPerRow; c++) {
            var cellX = MARGIN_X + labelW + c * (cellSize + cellGap);

            ctx.save();
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(cellX, boxY, cellSize, cellSize);
            ctx.strokeStyle = '#c82626';
            ctx.lineWidth = 2.8;
            ctx.strokeRect(cellX, boxY, cellSize, cellSize);

            // Crosshair
            ctx.setLineDash([7, 7]);
            ctx.strokeStyle = '#f27a7a';
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.moveTo(cellX + cellSize / 2, boxY);
            ctx.lineTo(cellX + cellSize / 2, boxY + cellSize);
            ctx.moveTo(cellX, boxY + cellSize / 2);
            ctx.lineTo(cellX + cellSize, boxY + cellSize / 2);
            ctx.stroke();

            if (gridType === 'mi') {
              ctx.strokeStyle = '#f7a6a6';
              ctx.lineWidth = 1.3;
              ctx.beginPath();
              ctx.moveTo(cellX, boxY);
              ctx.lineTo(cellX + cellSize, boxY + cellSize);
              ctx.moveTo(cellX + cellSize, boxY);
              ctx.lineTo(cellX, boxY + cellSize);
              ctx.stroke();
            }
            ctx.setLineDash([]);

            var charColor = null;
            if (c === 0) charColor = '#0f172a';
            else if (mode === 'trace-full') charColor = '#aeb7c4';
            else if (mode === 'trace-half' && c <= 3) charColor = '#aeb7c4';

            if (charColor) {
              ctx.fillStyle = charColor;
              ctx.font = Math.round(cellSize * 0.72) + 'px ' + FONT_FAMILY;
              ctx.textAlign = 'center';
              ctx.textBaseline = 'middle';
              ctx.fillText(it.char, cellX + cellSize / 2, boxY + cellSize / 2 + 4);
            }
            ctx.restore();
          }
        }

        drawFooter(ctx, '小学生家长减负工作台 · 高清 A4 字帖（200 DPI · 长按保存可打印）', pIdx + 1, pages.length);
        results.push(canvasToResult(canvas, '生字帖_第' + (pIdx + 1) + '页.png', pIdx + 1, pages.length));
      }
      return results;
    });
  }

  function exportMathQuestionsImages(params) {
    var opts = params || {};
    var problems = Array.isArray(opts.problems) ? opts.problems : [];
    if (problems.length === 0) {
      return Promise.reject(new Error('没有可导出的口算题，请先生成题目。'));
    }
    var title = opts.title || ('小学数学口算打卡练习（' + problems.length + '题）');
    var subtitle = opts.subtitle || '本图片仅含题目（答案请单独导出答案卡）';
    var cols = opts.columns === 3 ? 3 : 4;
    var rowsPerPage = problems.length <= 30 ? 10 : (cols === 3 ? 22 : 25);
    var itemsPerPage = cols * rowsPerPage;
    var pages = paginate(problems, itemsPerPage);

    try {
      assertSupportedChars(
        [title, subtitle].concat(problems.map(function (p) { return String(p.expr || ''); }))
      );
    } catch (err) {
      return Promise.reject(err);
    }

    return ensureFontReady().then(function () {
      var results = [];
      var colW = (A4_W - MARGIN_X * 2) / cols;

      for (var pIdx = 0; pIdx < pages.length; pIdx++) {
        var canvas = createCanvas(opts.canvasFactory);
        var ctx = canvas.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, A4_W, A4_H);

        var headerBottom = drawHeader(ctx, title, subtitle, [
          '用时：____分____秒',
          '对题：____ / ' + problems.length
        ]);

        var slice = pages[pIdx];
        var startIdx = pIdx * itemsPerPage;
        var topGap = 86;
        var availH = (A4_H - MARGIN_BOTTOM - 58) - (headerBottom + topGap);
        var rowStep = Math.min(110, Math.max(66, Math.floor(availH / rowsPerPage)));
        var fontSize = cols === 3 ? 31 : 30;
        var topY = headerBottom + topGap;

        ctx.save();
        ctx.textBaseline = 'middle';
        for (var i = 0; i < slice.length; i++) {
          var prob = slice[i];
          var col = Math.floor(i / rowsPerPage);
          var row = i % rowsPerPage;
          var x = MARGIN_X + col * colW + 8;
          var y = topY + row * rowStep;

          var numStr = (startIdx + i + 1) + '. ';
          ctx.fillStyle = '#64748b';
          ctx.font = '25px ' + FONT_FAMILY;
          var numW = ctx.measureText(numStr).width;
          ctx.fillText(numStr, x, y);

          var exprStr = prob.expr + ' = ';
          ctx.fillStyle = '#0f172a';
          ctx.font = fontSize + 'px ' + FONT_FAMILY;
          ctx.fillText(exprStr, x + numW, y);

          var exprW = ctx.measureText(exprStr).width;
          var lineStart = x + numW + exprW + 6;
          var lineEnd = Math.min(x + colW - 36, lineStart + 92);
          if (lineEnd > lineStart + 20) {
            ctx.strokeStyle = '#64748b';
            ctx.lineWidth = 1.8;
            ctx.beginPath();
            ctx.moveTo(lineStart, y + 16);
            ctx.lineTo(lineEnd, y + 16);
            ctx.stroke();
          }
        }
        ctx.restore();

        drawFooter(ctx, '小学生家长减负工作台 · 高清 A4 口算练习单（不含答案）', pIdx + 1, pages.length);
        results.push(canvasToResult(canvas, '口算题_第' + (pIdx + 1) + '页.png', pIdx + 1, pages.length));
      }
      return results;
    });
  }

  function exportMathAnswersImages(params) {
    var opts = params || {};
    var problems = Array.isArray(opts.problems) ? opts.problems : [];
    if (problems.length === 0) {
      return Promise.reject(new Error('没有可导出的答案，请先生成题目。'));
    }
    var title = opts.title || ('口算参考答案卡（' + problems.length + '题）');
    var subtitle = opts.subtitle || '仅供家长核对批改使用 · 已与学生练习单分离';
    var cols = 5;
    var rowsPerPage = 25;
    var itemsPerPage = cols * rowsPerPage;
    var pages = paginate(problems, itemsPerPage);

    try {
      assertSupportedChars(
        [title, subtitle].concat(problems.map(function (p) { return String(p.ans || ''); }))
      );
    } catch (err) {
      return Promise.reject(err);
    }

    return ensureFontReady().then(function () {
      var results = [];
      var colW = (A4_W - MARGIN_X * 2) / cols;

      for (var pIdx = 0; pIdx < pages.length; pIdx++) {
        var canvas = createCanvas(opts.canvasFactory);
        var ctx = canvas.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, A4_W, A4_H);

        var headerBottom = drawHeader(ctx, title, subtitle, [
          '核对日期：________',
          '正确：____ / ' + problems.length
        ]);

        var slice = pages[pIdx];
        var startIdx = pIdx * itemsPerPage;
        var topGap = 80;
        var availH = (A4_H - MARGIN_BOTTOM - 58) - (headerBottom + topGap);
        var rowStep = Math.min(82, Math.max(60, Math.floor(availH / rowsPerPage)));
        var topY = headerBottom + topGap;

        ctx.save();
        ctx.textBaseline = 'middle';
        for (var i = 0; i < slice.length; i++) {
          var prob = slice[i];
          var col = Math.floor(i / rowsPerPage);
          var row = i % rowsPerPage;
          var x = MARGIN_X + col * colW + 10;
          var y = topY + row * rowStep;

          var label = (startIdx + i + 1) + '. ';
          ctx.fillStyle = '#64748b';
          ctx.font = '26px ' + FONT_FAMILY;
          var labelW = ctx.measureText(label).width;
          ctx.fillText(label, x, y);

          ctx.fillStyle = '#0f172a';
          ctx.font = 'bold 31px ' + FONT_FAMILY;
          ctx.fillText(String(prob.ans), x + labelW, y);
        }
        ctx.restore();

        drawFooter(ctx, '小学生家长减负工作台 · 家长专用参考答案卡（200 DPI）', pIdx + 1, pages.length);
        results.push(canvasToResult(canvas, '口算答案_第' + (pIdx + 1) + '页.png', pIdx + 1, pages.length));
      }
      return results;
    });
  }

  return {
    A4_W: A4_W,
    A4_H: A4_H,
    paginate: paginate,
    exportZitieImages: exportZitieImages,
    exportMathQuestionsImages: exportMathQuestionsImages,
    exportMathAnswersImages: exportMathAnswersImages
  };
});
