/**
 * 小学生家长减负工作台 · 标准 A4 纵向矢量 PDF 导出引擎
 * - 依赖本地托管的 pdf-lib v1.17.1 + @pdf-lib/fontkit v1.1.1 + 霞鹜文楷 GB Lite (OFL 1.1)
 * - 支持字帖（田字格/米字格严格正方形、自动分页）、口算题（不含答案）、口算答案（独立分页）
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.PdfExporter = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  var A4_W = 595.28; // pt (210mm)
  var A4_H = 841.89; // pt (297mm)
  var MARGIN_X = 36;
  var MARGIN_TOP = 36;
  var MARGIN_BOTTOM = 36;
  var DEFAULT_FONT_URL = 'assets/fonts/ParentStationKai-Regular.woff';

  var cachedFontBytes = null;

  /**
   * Root-cause fix for @pdf-lib/fontkit v1.1.1 TTFSubset odd-length glyf bug:
   * When indexToLocFormat switches to 0 (short offsets, shifted right by 1),
   * fontkit forgets to pad odd-length glyf buffers to 2-byte boundaries,
   * shifting subsequent glyphs by 1 byte and dropping them in Poppler/PDFium.
   */
  function wrapFontkitWithAlignedSubset(fkLib) {
    if (!fkLib || fkLib.__alignedSubsetPatched) return fkLib;
    var wrapped = Object.assign({}, fkLib, {
      __alignedSubsetPatched: true,
      create: function (buffer, postscriptName) {
        var font = fkLib.create(buffer, postscriptName);
        var origCreateSubset = font.createSubset.bind(font);
        font.createSubset = function () {
          var sub = origCreateSubset();
          if (typeof sub._addGlyph === 'function') {
            var origAddGlyph = sub._addGlyph.bind(sub);
            sub._addGlyph = function (gid) {
              var prevLen = this.glyf.length;
              var res = origAddGlyph(gid);
              if (this.glyf.length > prevLen) {
                var lastIdx = this.glyf.length - 1;
                var buf = this.glyf[lastIdx];
                if (buf && (buf.length & 1) === 1) {
                  var BufCtor = buf.constructor;
                  var padded = buf;
                  if (typeof BufCtor.concat === 'function' && typeof BufCtor.alloc === 'function') {
                    var pad = BufCtor.alloc(1);
                    pad[0] = 0;
                    padded = BufCtor.concat([buf, pad]);
                  } else if (typeof BufCtor.from === 'function') {
                    var tmp = new Uint8Array(buf.length + 1);
                    tmp.set(buf);
                    padded = BufCtor.from(tmp);
                  } else {
                    padded = new BufCtor(buf.length + 1);
                    padded.set(buf);
                    padded[buf.length] = 0;
                  }
                  this.glyf[lastIdx] = padded;
                  this.offset += (padded.length - buf.length);
                }
              }
              return res;
            };
          }
          return sub;
        };
        return font;
      }
    });
    return wrapped;
  }

  function findUnsupportedChars(texts, font) {
    var charset = (typeof window !== 'undefined' && window.FontCharset) || (typeof globalThis !== 'undefined' && globalThis.FontCharset);
    var combined = Array.isArray(texts) ? texts.join('') : String(texts || '');
    if (charset && typeof charset.findMissing === 'function') {
      return charset.findMissing(combined);
    }
    if (font && typeof font.getCharacterSet === 'function') {
      var supported = new Set(font.getCharacterSet());
      var missing = [];
      var seen = new Set();
      Array.from(combined).forEach(function (ch) {
        if (ch === '\n' || ch === '\r' || ch === '\t' || ch === ' ') return;
        var cp = ch.codePointAt(0);
        if (!supported.has(cp) && !seen.has(ch)) {
          seen.add(ch);
          missing.push(ch);
        }
      });
      return missing;
    }
    return [];
  }

  function assertSupportedChars(texts, font) {
    var missing = findUnsupportedChars(texts, font);
    if (missing.length > 0) {
      var preview = missing.slice(0, 12).join('、') + (missing.length > 12 ? ' 等共 ' + missing.length + ' 字' : '');
      throw new Error('当前离线楷体字库不包含以下字符，无法安全导出 PDF（避免缺字）：' + preview + '。请更换这些字符或使用「浏览器打印 → 另存为 PDF」。');
    }
  }

  function getLibs() {
    var PDFLib = (typeof window !== 'undefined' && window.PDFLib) || (typeof globalThis !== 'undefined' && globalThis.PDFLib);
    var fontkit = (typeof window !== 'undefined' && window.fontkit) || (typeof globalThis !== 'undefined' && globalThis.fontkit);
    if (!PDFLib || !fontkit) {
      throw new Error('本地 PDF 引擎未加载（缺少 pdf-lib 或 fontkit）。请使用本地 HTTP 服务打开本工具。');
    }
    return { PDFLib: PDFLib, fontkit: fontkit };
  }

  async function loadFontBytes(customFontBytes, fontUrl) {
    if (customFontBytes) return customFontBytes;
    if (cachedFontBytes) return cachedFontBytes;
    var url = fontUrl || DEFAULT_FONT_URL;
    var resp;
    try {
      resp = await fetch(url);
    } catch (e) {
      throw new Error('无法加载本地楷体字体文件（' + url + '）。如果是直接双击 index.html 打开，请改用 npm start 或 python -m http.server 3000 启动后访问。');
    }
    if (!resp.ok) {
      throw new Error('加载本地楷体字体失败（HTTP ' + resp.status + '）：' + url);
    }
    var buf = await resp.arrayBuffer();
    cachedFontBytes = new Uint8Array(buf);
    return cachedFontBytes;
  }

  async function createDocWithFont(options) {
    var opts = options || {};
    var libs = getLibs();
    var doc = await libs.PDFLib.PDFDocument.create();
    doc.registerFontkit(wrapFontkitWithAlignedSubset(libs.fontkit));
    var fontBytes = await loadFontBytes(opts.fontBytes, opts.fontUrl);
    var font = await doc.embedFont(fontBytes, { subset: true });
    return { doc: doc, font: font, rgb: libs.PDFLib.rgb };
  }

  function drawDashedLine(page, x1, y1, x2, y2, color, thickness, dashArr) {
    page.drawLine({
      start: { x: x1, y: y1 },
      end: { x: x2, y: y2 },
      thickness: thickness,
      color: color,
      dashArray: dashArr
    });
  }

  function drawHeader(page, font, rgb, title, subtitle, rightLines) {
    var yTitle = A4_H - MARGIN_TOP - 18;
    var maxTitleW = A4_W - MARGIN_X * 2;
    var titleSize = 15.5;
    while (titleSize > 11 && font.widthOfTextAtSize(title, titleSize) > maxTitleW) {
      titleSize -= 0.5;
    }
    page.drawText(title, {
      x: MARGIN_X,
      y: yTitle,
      size: titleSize,
      font: font,
      color: rgb(0.06, 0.09, 0.16)
    });

    // Put subtitle (left) and rightLines (right) cleanly on row 2 below title so long titles never collide
    var yRow2 = yTitle - 18;
    if (subtitle) {
      page.drawText(subtitle, {
        x: MARGIN_X,
        y: yRow2,
        size: 8.8,
        font: font,
        color: rgb(0.39, 0.45, 0.55)
      });
    }
    var rightBottom = yRow2;
    if (Array.isArray(rightLines) && rightLines.length > 0) {
      rightLines.forEach(function (line, i) {
        var lw = font.widthOfTextAtSize(line, 8.8);
        var ly = yRow2 - i * 13;
        page.drawText(line, {
          x: A4_W - MARGIN_X - lw,
          y: ly,
          size: 8.8,
          font: font,
          color: rgb(0.28, 0.33, 0.41)
        });
        if (ly < rightBottom) rightBottom = ly;
      });
    }
    var lineY = Math.min(yRow2, rightBottom) - 10;
    page.drawLine({
      start: { x: MARGIN_X, y: lineY },
      end: { x: A4_W - MARGIN_X, y: lineY },
      thickness: 1.2,
      color: rgb(0.12, 0.16, 0.23)
    });
    return lineY;
  }

  function drawFooter(page, font, rgb, leftText, pageNum, totalPages) {
    var y = MARGIN_BOTTOM - 10;
    page.drawLine({
      start: { x: MARGIN_X, y: y + 12 },
      end: { x: A4_W - MARGIN_X, y: y + 12 },
      thickness: 0.5,
      color: rgb(0.8, 0.84, 0.88)
    });
    page.drawText(leftText, {
      x: MARGIN_X,
      y: y,
      size: 8,
      font: font,
      color: rgb(0.55, 0.59, 0.65)
    });
    var pgText = '第 ' + pageNum + ' / ' + totalPages + ' 页';
    var pgW = font.widthOfTextAtSize(pgText, 8);
    page.drawText(pgText, {
      x: A4_W - MARGIN_X - pgW,
      y: y,
      size: 8,
      font: font,
      color: rgb(0.45, 0.5, 0.58)
    });
  }

  function drawCenteredChar(page, font, ch, boxX, boxY, boxSize, fontSize, color) {
    var w = font.widthOfTextAtSize(ch, fontSize);
    var ascent = fontSize * 0.78;
    var x = boxX + (boxSize - w) / 2;
    var y = boxY + (boxSize - ascent) / 2 + fontSize * 0.04;
    page.drawText(ch, {
      x: x,
      y: y,
      size: fontSize,
      font: font,
      color: color
    });
  }

  /**
   * 1. 字帖 A4 纵向矢量 PDF
   */
  async function exportZitiePdf(params) {
    var items = Array.isArray(params.items) ? params.items : [];
    if (items.length === 0) {
      throw new Error('没有可导出的汉字，请先选择课程或输入汉字。');
    }
    var gridType = params.gridType === 'tian' ? 'tian' : 'mi';
    var mode = params.mode || 'trace-half';
    var title = params.title || '小学语文生字练字帖';
    var subtitle = params.subtitle || '规范汉字书写训练';
    var cellsPerRow = 7;
    var rowsPerPage = 10;
    var totalPages = Math.ceil(items.length / rowsPerPage);

    var ctx = await createDocWithFont(params);
    var doc = ctx.doc;
    var font = ctx.font;
    var rgb = ctx.rgb;

    // Explicitly reject unsupported rare characters instead of silently dropping glyphs
    assertSupportedChars(
      [title, subtitle].concat(items.map(function (it) { return (it.char || '') + (it.pinyin || ''); })),
      font
    );

    var labelW = 68;
    var cellGap = 6;
    var availGridW = (A4_W - MARGIN_X * 2) - labelW - cellGap * (cellsPerRow - 1);
    var cellSize = Math.min(54, Math.floor(availGridW / cellsPerRow)); // exact square
    var rowStep = 64;

    var redBorder = rgb(0.78, 0.15, 0.15);
    var redDash = rgb(0.95, 0.48, 0.48);
    var redDiag = rgb(0.97, 0.65, 0.65);
    var solidColor = rgb(0.06, 0.09, 0.16);
    var traceColor = rgb(0.68, 0.72, 0.78);
    var pinyinColor = rgb(0.82, 0.18, 0.28);

    for (var pIdx = 0; pIdx < totalPages; pIdx++) {
      var page = doc.addPage([A4_W, A4_H]);
      var headerBottom = drawHeader(page, font, rgb, title, subtitle, [
        '班级：_________  姓名：_________',
        '日期：_________  共 ' + items.length + ' 字'
      ]);

      var pageItems = items.slice(pIdx * rowsPerPage, (pIdx + 1) * rowsPerPage);
      var startTopY = headerBottom - 16;

      for (var r = 0; r < pageItems.length; r++) {
        var it = pageItems[r];
        var boxY = startTopY - (r + 1) * cellSize - r * (rowStep - cellSize);

        // Left pinyin + exemplar label
        var py = it.pinyin || '';
        if (py) {
          var pyW = font.widthOfTextAtSize(py, 9);
          page.drawText(py, {
            x: MARGIN_X + (labelW - 8 - pyW) / 2,
            y: boxY + cellSize - 13,
            size: 9,
            font: font,
            color: pinyinColor
          });
        }
        drawCenteredChar(page, font, it.char, MARGIN_X, boxY + (py ? -3 : 0), Math.min(labelW - 8, cellSize), 26, solidColor);

        // Square grid cells
        for (var c = 0; c < cellsPerRow; c++) {
          var cellX = MARGIN_X + labelW + c * (cellSize + cellGap);
          page.drawRectangle({
            x: cellX,
            y: boxY,
            width: cellSize,
            height: cellSize,
            borderColor: redBorder,
            borderWidth: 1.0,
            color: rgb(1, 1, 1)
          });

          // Crosshair dashed lines
          drawDashedLine(page, cellX + cellSize / 2, boxY, cellX + cellSize / 2, boxY + cellSize, redDash, 0.55, [2.5, 2.5]);
          drawDashedLine(page, cellX, boxY + cellSize / 2, cellX + cellSize, boxY + cellSize / 2, redDash, 0.55, [2.5, 2.5]);

          if (gridType === 'mi') {
            drawDashedLine(page, cellX, boxY, cellX + cellSize, boxY + cellSize, redDiag, 0.45, [2.5, 2.5]);
            drawDashedLine(page, cellX, boxY + cellSize, cellX + cellSize, boxY, redDiag, 0.45, [2.5, 2.5]);
          }

          var drawColor = null;
          if (c === 0) {
            drawColor = solidColor;
          } else if (mode === 'trace-full') {
            drawColor = traceColor;
          } else if (mode === 'trace-half' && c <= 3) {
            drawColor = traceColor;
          }

          if (drawColor) {
            drawCenteredChar(page, font, it.char, cellX, boxY, cellSize, Math.round(cellSize * 0.7), drawColor);
          }
        }
      }

      drawFooter(page, font, rgb, '小学生家长减负工作台 · 标准 A4 纵向矢量字帖（ParentStationKai）', pIdx + 1, totalPages);
    }

    return await doc.save();
  }

  /**
   * 2. 口算练习题 A4 纵向 PDF（不含答案）
   */
  async function exportMathQuestionsPdf(params) {
    var problems = Array.isArray(params.problems) ? params.problems : [];
    if (problems.length === 0) {
      throw new Error('没有可导出的口算题，请先生成题目。');
    }
    var title = params.title || ('小学数学口算打卡练习 (' + problems.length + '题)');
    var subtitle = params.subtitle || '本文件仅含题目（答案请单独导出答案卡）';
    var cols = params.columns === 3 ? 3 : 4;
    var rowsPerPage = problems.length <= 30 ? 10 : (cols === 3 ? 22 : 25);
    var itemsPerPage = cols * rowsPerPage;
    var totalPages = Math.ceil(problems.length / itemsPerPage);

    var ctx = await createDocWithFont(params);
    var doc = ctx.doc;
    var font = ctx.font;
    var rgb = ctx.rgb;

    // Explicitly reject unsupported rare characters instead of silently dropping glyphs
    assertSupportedChars(
      [title, subtitle].concat(problems.map(function (p) { return String(p.expr || ''); })),
      font
    );

    var colW = (A4_W - MARGIN_X * 2) / cols;

    for (var pIdx = 0; pIdx < totalPages; pIdx++) {
      var page = doc.addPage([A4_W, A4_H]);
      var headerBottom = drawHeader(page, font, rgb, title, subtitle, [
        '用时：____分____秒',
        '对题：____ / ' + problems.length
      ]);

      var startIdx = pIdx * itemsPerPage;
      var slice = problems.slice(startIdx, startIdx + itemsPerPage);
      // Generous breathing room between header divider line and row 1 (especially for 100-problem sheets)
      var topGap = 36;
      var availH = headerBottom - MARGIN_BOTTOM - 48;
      var rowStep = Math.min(34, Math.max(22, availH / rowsPerPage));
      var fontSize = cols === 3 ? 11.2 : 11;
      var topY = headerBottom - topGap;

      for (var i = 0; i < slice.length; i++) {
        var prob = slice[i];
        var col = Math.floor(i / rowsPerPage);
        var row = i % rowsPerPage;
        var x = MARGIN_X + col * colW + 4;
        var y = topY - row * rowStep;

        var numStr = (startIdx + i + 1) + '. ';
        var numW = font.widthOfTextAtSize(numStr, 9);
        page.drawText(numStr, {
          x: x,
          y: y + 0.5,
          size: 9,
          font: font,
          color: rgb(0.45, 0.5, 0.58)
        });

        var exprStr = prob.expr + ' = ';
        page.drawText(exprStr, {
          x: x + numW,
          y: y,
          size: fontSize,
          font: font,
          color: rgb(0.06, 0.09, 0.16)
        });

        var exprW = font.widthOfTextAtSize(exprStr, fontSize);
        var lineStart = x + numW + exprW + 2;
        var lineEnd = Math.min(x + colW - 14, lineStart + 34);
        if (lineEnd > lineStart + 8) {
          page.drawLine({
            start: { x: lineStart, y: y - 2 },
            end: { x: lineEnd, y: y - 2 },
            thickness: 0.6,
            color: rgb(0.55, 0.6, 0.68)
          });
        }
      }

      drawFooter(page, font, rgb, '小学生家长减负工作台 · 学生用口算练习单（不含答案）', pIdx + 1, totalPages);
    }

    return await doc.save();
  }

  /**
   * 3. 口算答案卡 A4 纵向 PDF（独立分页，默认与题目分离）
   */
  async function exportMathAnswersPdf(params) {
    var problems = Array.isArray(params.problems) ? params.problems : [];
    if (problems.length === 0) {
      throw new Error('没有可导出的答案，请先生成题目。');
    }
    var title = params.title || ('口算参考答案卡 (' + problems.length + '题)');
    var subtitle = params.subtitle || '仅供家长核对批改使用 · 与学生练习单分离';
    var cols = 5;
    var rowsPerPage = 25;
    var itemsPerPage = cols * rowsPerPage;
    var totalPages = Math.ceil(problems.length / itemsPerPage);

    var ctx = await createDocWithFont(params);
    var doc = ctx.doc;
    var font = ctx.font;
    var rgb = ctx.rgb;

    // Explicitly reject unsupported rare characters instead of silently dropping glyphs
    assertSupportedChars(
      [title, subtitle].concat(problems.map(function (p) { return String(p.ans || ''); })),
      font
    );

    var colW = (A4_W - MARGIN_X * 2) / cols;

    for (var pIdx = 0; pIdx < totalPages; pIdx++) {
      var page = doc.addPage([A4_W, A4_H]);
      var headerBottom = drawHeader(page, font, rgb, title, subtitle, [
        '核对日期：_________',
        '正确：____ / ' + problems.length
      ]);

      var startIdx = pIdx * itemsPerPage;
      var slice = problems.slice(startIdx, startIdx + itemsPerPage);
      var availH = headerBottom - MARGIN_BOTTOM - 44;
      var rowStep = Math.min(28, Math.max(22, availH / rowsPerPage));
      var topY = headerBottom - 32;

      for (var i = 0; i < slice.length; i++) {
        var prob = slice[i];
        var col = Math.floor(i / rowsPerPage);
        var row = i % rowsPerPage;
        var x = MARGIN_X + col * colW + 4;
        var y = topY - row * rowStep;

        var label = (startIdx + i + 1) + '. ';
        var labelW = font.widthOfTextAtSize(label, 9.5);
        page.drawText(label, {
          x: x,
          y: y,
          size: 9.5,
          font: font,
          color: rgb(0.45, 0.5, 0.58)
        });
        page.drawText(String(prob.ans), {
          x: x + labelW,
          y: y,
          size: 11,
          font: font,
          color: rgb(0.06, 0.09, 0.16)
        });
      }

      drawFooter(page, font, rgb, '小学生家长减负工作台 · 家长专用参考答案卡', pIdx + 1, totalPages);
    }

    return await doc.save();
  }

  function isWeChatBrowser() {
    if (typeof navigator === 'undefined') return false;
    return /MicroMessenger/i.test(navigator.userAgent || '');
  }

  function downloadPdfBytes(pdfBytes, filename) {
    if (typeof window === 'undefined' || typeof Blob === 'undefined' || typeof URL === 'undefined') {
      throw new Error('当前环境不支持浏览器文件下载');
    }
    var blob = new Blob([pdfBytes], { type: 'application/pdf' });
    var url = URL.createObjectURL(blob);
    var isWeChat = isWeChatBrowser();

    try {
      var a = document.createElement('a');
      a.href = url;
      a.download = filename || 'worksheet.pdf';
      a.rel = 'noopener';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function () {
        URL.revokeObjectURL(url);
      }, 15000);
      return { ok: true, isWeChat: isWeChat, url: url };
    } catch (_e) {
      return {
        ok: false,
        isWeChat: isWeChat,
        url: url,
        message: isWeChat
          ? '微信内置浏览器可能限制直接下载 PDF，请点击右上角「...」选择「在浏览器打开」后重新导出，或直接使用打印功能。'
          : '当前浏览器未能触发下载，请尝试使用系统浏览器（Chrome/Edge/Safari）打开，或使用「浏览器打印 → 另存为 PDF」。'
      };
    }
  }

  return {
    A4_W: A4_W,
    A4_H: A4_H,
    wrapFontkitWithAlignedSubset: wrapFontkitWithAlignedSubset,
    findUnsupportedChars: findUnsupportedChars,
    exportZitiePdf: exportZitiePdf,
    exportMathQuestionsPdf: exportMathQuestionsPdf,
    exportMathAnswersPdf: exportMathAnswersPdf,
    downloadPdfBytes: downloadPdfBytes,
    isWeChatBrowser: isWeChatBrowser
  };
});
