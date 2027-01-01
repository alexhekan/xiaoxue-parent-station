/**
 * 小学生家长减负工作台 · 页面交互与模块装配
 * 依赖本地模块：LocalIcons, TEXTBOOK_VOLUMES/DATA/HELPERS, MathEngine, ZitieEngine, DictationEngine, PdfExporter
 */
(function () {
  var currentMathProblems = [];
  var currentMathMeta = null;
  var currentZitieContext = { title: '', subtitle: '', items: [] };
  var currentDicContext = { volumeId: '', volumeLabel: '', lessonId: '', lessonTitle: '' };
  var mistakeZitieItems = null;
  var currentAudioEl = null;
  var storageAdapter = (typeof window !== 'undefined' && window.XhsBridge) ? XhsBridge.createStorageAdapter() : null;
  var mistakeStore = DictationEngine.createMistakeStore(undefined, storageAdapter);
  var dictation = null;
  var mistakeExpanded = false;
  var previewToken = 0;
  var activeTabId = 'zitie';

  function $(id) {
    return document.getElementById(id);
  }

  function showNotice(id, text, level) {
    var el = $(id);
    if (!el) return;
    if (!text) {
      el.classList.add('hidden');
      el.textContent = '';
      return;
    }
    el.className = 'notice mt-3 notice-' + (level || 'info');
    el.textContent = text;
    el.classList.remove('hidden');
  }

  function toggleModal(id) {
    var el = $(id);
    if (el) el.classList.toggle('hidden');
  }
  window.toggleModal = toggleModal;

  // ----------------------------------------------------
  // 1. Tab 切换
  // ----------------------------------------------------
  function switchTab(tabId) {
    // 离开听写页时，若正在播放则自动暂停并取消当前音频/试听
    if (activeTabId === 'dictation' && tabId !== 'dictation' && dictation) {
      var curSnap = dictation.getSnapshot();
      if (curSnap.status === 'playing') {
        dictation.pause();
      } else {
        stopAllAudio();
      }
    }
    activeTabId = tabId;

    var contents = document.querySelectorAll('.tab-content');
    for (var i = 0; i < contents.length; i++) {
      contents[i].classList.add('hidden');
    }
    var btns = document.querySelectorAll('.tab-btn');
    for (var j = 0; j < btns.length; j++) {
      btns[j].classList.remove('active');
    }
    var activeContent = $('section-' + tabId);
    var activeBtn = $('tab-' + tabId);
    if (activeContent) activeContent.classList.remove('hidden');
    if (activeBtn) activeBtn.classList.add('active');

    if (tabId === 'zitie') renderZitie();
    if (tabId === 'math' && currentMathProblems.length === 0) generateMathProblems();
    if (tabId === 'lab') {
      updateClockFromSlider();
      updateFraction();
      solveJiTu();
    }
  }
  window.switchTab = switchTab;

  function finishDictationAndShowZitie() {
    if (dictation) dictation.finish();
    renderZitie();
  }
  window.finishDictationAndShowZitie = finishDictationAndShowZitie;

  // ----------------------------------------------------
  // 2. 共享教材下拉菜单（字帖与听写共用 TEXTBOOK_VOLUMES）
  // ----------------------------------------------------
  function populateGradeSelect(selectId, defaultId) {
    var sel = $(selectId);
    if (!sel) return;
    sel.innerHTML = '';

    var verifiedGroup = document.createElement('optgroup');
    verifiedGroup.label = '已转录册次（待人工抽检）';
    var soonGroup = document.createElement('optgroup');
    soonGroup.label = '筹备中（暂未录入）';

    TEXTBOOK_VOLUMES.forEach(function (v) {
      var opt = document.createElement('option');
      opt.value = v.id;
      if (v.status === 'verified') {
        opt.textContent = v.label + ' · ' + v.writingCount + '写' + (v.recognitionCount ? '+' + v.recognitionCount + '认' : '');
        opt.title = v.label + '（' + v.edition + ' · ' + v.writingCount + '写' + (v.recognitionCount ? '+' + v.recognitionCount + '认' : '') + '）';
        if (v.id === defaultId) opt.selected = true;
        verifiedGroup.appendChild(opt);
      } else {
        opt.textContent = v.label + '（筹备中）';
        opt.disabled = true;
        soonGroup.appendChild(opt);
      }
    });

    sel.appendChild(verifiedGroup);
    sel.appendChild(soonGroup);

    var customOpt = document.createElement('option');
    customOpt.value = 'custom';
    customOpt.textContent = selectId === 'zt-grade' ? '自定义汉字（不限字数）' : '自定义听写词语';
    sel.appendChild(customOpt);
  }

  function populateLessonSelect(gradeId, lessonSelectId) {
    var lessonSel = $(lessonSelectId);
    if (!lessonSel) return;
    lessonSel.innerHTML = '';
    if (gradeId === 'custom') {
      var cOpt = document.createElement('option');
      cOpt.value = 'custom';
      cOpt.textContent = '自定义输入模式';
      lessonSel.appendChild(cOpt);
      lessonSel.disabled = true;
      return;
    }
    var lessons = TEXTBOOK_HELPERS.getLessonsByVolume(gradeId);
    if (lessons.length === 0) {
      var emptyOpt = document.createElement('option');
      emptyOpt.value = '';
      emptyOpt.textContent = '该册筹备中';
      lessonSel.appendChild(emptyOpt);
      lessonSel.disabled = true;
      return;
    }
    lessonSel.disabled = false;
    lessons.forEach(function (l, idx) {
      var opt = document.createElement('option');
      opt.value = String(idx);
      opt.textContent = l.title;
      opt.title = l.unit + ' · ' + l.title + '（' + l.items.length + '字）';
      lessonSel.appendChild(opt);
    });
  }

  function renderCoverageBar() {
    var bar = $('zt-coverage-bar');
    if (!bar) return;
    var summary = TEXTBOOK_HELPERS.getSummary();
    var volId = $('zt-grade').value;
    var vol = TEXTBOOK_HELPERS.getVolumeById(volId);
    var left = '<span><span class="badge badge-verified">已转录 ' + summary.verifiedVolumes + ' / ' + summary.totalVolumes + ' 册（待人工抽检）</span> '
      + '共 ' + summary.totalLessons + ' 课/园地 · 写字表 ' + summary.totalWritingChars + ' 字'
      + (summary.totalRecognitionChars ? ' + 会认字 ' + summary.totalRecognitionChars + ' 字' : '')
      + ' · 其余册次筹备中</span>';
    var right = vol
      ? '<span class="text-xs text-muted">当前：' + vol.edition + ' · ' + vol.charTypeSummary + '</span>'
      : '<span class="text-xs text-muted">自定义模式：完整保留全部输入汉字并自动分页</span>';
    bar.innerHTML = left + right;
  }

  // ----------------------------------------------------
  // 3. 生字帖模块
  // ----------------------------------------------------
  function onGradeChange() {
    mistakeZitieItems = null;
    var grade = $('zt-grade').value;
    var customWrap = $('zt-custom-wrap');
    if (grade === 'custom') {
      customWrap.classList.remove('hidden');
    } else {
      customWrap.classList.add('hidden');
    }
    populateLessonSelect(grade, 'zt-lesson');
    renderZitie();
  }
  window.onGradeChange = onGradeChange;

  function renderZitie() {
    var shield = $('zt-dic-shield');
    var pagesContainer = $('zt-pages-container');
    var dicSnap = dictation ? dictation.getSnapshot() : null;
    // 听写进行中或暂停时，遮挡并清空字帖内容以防止泄露答案
    if (dicSnap && (dicSnap.status === 'playing' || dicSnap.status === 'paused')) {
      if (shield) shield.classList.remove('hidden');
      pagesContainer.innerHTML = '';
      pagesContainer.classList.add('hidden');
      currentZitieContext = { title: '', subtitle: '', items: [] };
      renderCoverageBar();
      return;
    }
    if (shield) shield.classList.add('hidden');
    pagesContainer.classList.remove('hidden');

    var grade = $('zt-grade').value;
    var gridType = $('zt-grid-type').value;
    var mode = $('zt-mode').value;

    var items = [];
    var title = '小学语文同步生字练字帖';
    var subtitle = '';

    if (grade === 'custom') {
      var raw = $('zt-custom-text').value;
      if (mistakeZitieItems && mistakeZitieItems.length > 0 && raw.trim() === mistakeZitieItems.map(function (m) { return m.char; }).join(' ')) {
        items = mistakeZitieItems.slice();
        title = '错字专练 A4 字帖';
        subtitle = '周末巩固专练 · 共 ' + items.length + ' 个错字（含拼音）';
      } else {
        mistakeZitieItems = null;
        items = ZitieEngine.parseCustomChars(raw);
        title = '自定义汉字练字帖';
        subtitle = items.length > 0 ? ('共 ' + items.length + ' 个汉字 · 自动分页排版') : '';
      }
    } else {
      var vol = TEXTBOOK_HELPERS.getVolumeById(grade);
      var lessons = TEXTBOOK_HELPERS.getLessonsByVolume(grade);
      var idx = Number.parseInt($('zt-lesson').value, 10);
      var curLesson = Number.isNaN(idx) ? lessons[0] : (lessons[idx] || lessons[0]);
      if (vol && curLesson) {
        items = curLesson.items.slice();
        title = vol.label + ' · ' + curLesson.title;
        subtitle = vol.edition + ' · ' + curLesson.unit + ' · 共 ' + items.length + ' 字';
      }
    }

    currentZitieContext = { title: title, subtitle: subtitle, items: items };
    renderCoverageBar();
    showNotice('zt-status-msg', '');
    pagesContainer.innerHTML = '';

    if (items.length === 0) {
      var empty = document.createElement('div');
      empty.className = 'a4-sheet';
      empty.innerHTML = '<div class="empty-state">'
        + (grade === 'custom'
          ? '请输入需要练习的汉字。输入为空时不会使用默认汉字替代。'
          : '该册教材正在筹备中，请先选择已转录的册次或切换为「自定义汉字」。')
        + '</div>';
      pagesContainer.appendChild(empty);
      return;
    }

    var pages = ZitieEngine.paginateItems(items, ZitieEngine.ROWS_PER_PAGE);
    pages.forEach(function (pageItems, pIdx) {
      var sheet = document.createElement('div');
      sheet.className = 'a4-sheet';

      var header = document.createElement('div');
      header.className = 'sheet-header';
      header.innerHTML = '<div>'
        + '<h2 class="sheet-title kaiti-font">' + escapeHtml(title) + '</h2>'
        + '<p class="sheet-subtitle">' + escapeHtml(subtitle) + '</p>'
        + '</div>'
        + '<div class="sheet-meta">'
        + '<span>班级：________</span>'
        + '<span>姓名：________</span>'
        + '<span>第 ' + (pIdx + 1) + ' / ' + pages.length + ' 页</span>'
        + '</div>';
      sheet.appendChild(header);

      var rowsWrap = document.createElement('div');
      rowsWrap.className = 'zitie-rows';

      pageItems.forEach(function (it) {
        var row = document.createElement('div');
        row.className = 'zitie-row';

        var labelBox = document.createElement('div');
        labelBox.className = 'zitie-label';
        labelBox.innerHTML = '<div class="zitie-pinyin mono">' + escapeHtml(it.pinyin || '') + '</div>'
          + '<div class="zitie-char-ref kaiti-font">' + escapeHtml(it.char) + '</div>';
        row.appendChild(labelBox);

        var gridWrap = document.createElement('div');
        gridWrap.className = 'zitie-grid-wrap';

        for (var c = 0; c < ZitieEngine.CELLS_PER_ROW; c++) {
          var cell = document.createElement('div');
          cell.className = 'grid-cell ' + (gridType === 'mi' ? 'grid-mi' : 'grid-tian');

          if (gridType === 'mi') {
            var d1 = document.createElement('div');
            d1.className = 'grid-mi-diag1';
            var d2 = document.createElement('div');
            d2.className = 'grid-mi-diag2';
            cell.appendChild(d1);
            cell.appendChild(d2);
          }

          var span = null;
          if (c === 0) {
            span = document.createElement('span');
            span.className = 'char-main char-solid';
            span.textContent = it.char;
          } else if (mode === 'trace-full' || (mode === 'trace-half' && c <= 3)) {
            span = document.createElement('span');
            span.className = 'char-main char-trace';
            span.textContent = it.char;
          }
          if (span) cell.appendChild(span);
          gridWrap.appendChild(cell);
        }

        row.appendChild(gridWrap);
        rowsWrap.appendChild(row);
      });

      sheet.appendChild(rowsWrap);

      var footer = document.createElement('div');
      footer.className = 'sheet-footer';
      footer.innerHTML = '<span>规范楷体：ParentStationKai（SIL OFL 1.1）· 保持正确坐姿与握笔姿势</span>'
        + '<span>第 ' + (pIdx + 1) + ' / ' + pages.length + ' 页</span>';
      sheet.appendChild(footer);

      pagesContainer.appendChild(sheet);
    });
  }
  window.renderZitie = renderZitie;

  async function handleExportZitiePdf() {
    if (!currentZitieContext.items || currentZitieContext.items.length === 0) {
      showNotice('zt-status-msg', '当前没有可导出的汉字，请先选择课程或输入汉字。', 'warn');
      return;
    }
    var btn = $('zt-export-pdf');
    btn.disabled = true;
    showNotice('zt-status-msg', '正在本地生成 A4 矢量字帖 PDF（首次需读取本地楷体字体）...', 'info');
    try {
      var bytes = await PdfExporter.exportZitiePdf({
        title: currentZitieContext.title,
        subtitle: currentZitieContext.subtitle,
        items: currentZitieContext.items,
        gridType: $('zt-grid-type').value,
        mode: $('zt-mode').value
      });
      var res = PdfExporter.downloadPdfBytes(bytes, '生字帖-' + currentZitieContext.items.length + '字.pdf');
      if (res.ok) {
        var extra = res.isWeChat ? '（检测到微信内置浏览器：若未自动开始下载，请点击右上角「...」→「在浏览器打开」后重试。）' : '';
        showNotice('zt-status-msg', '已生成 A4 纵向矢量字帖 PDF（' + Math.round(bytes.length / 1024) + ' KB，共 ' + Math.ceil(currentZitieContext.items.length / 10) + ' 页）。' + extra, 'success');
      } else {
        showNotice('zt-status-msg', res.message, 'warn');
      }
    } catch (e) {
      showNotice('zt-status-msg', e.message || '导出 PDF 失败，请改用浏览器打印。', 'error');
    } finally {
      btn.disabled = false;
    }
  }
  window.handleExportZitiePdf = handleExportZitiePdf;

  function openImagePreviewModal(title, images) {
    var titleEl = $('img-preview-title');
    if (titleEl) {
      var span = titleEl.querySelector('span');
      if (span) span.textContent = title;
    }
    var list = $('img-preview-list');
    list.innerHTML = '';
    images.forEach(function (imgInfo) {
      var item = document.createElement('div');
      item.className = 'img-preview-item';
      var img = document.createElement('img');
      img.src = imgInfo.dataUrl;
      img.alt = title + ' 第 ' + imgInfo.pageNum + ' 页';
      var meta = document.createElement('div');
      meta.className = 'flex-between text-xs text-muted';
      meta.innerHTML = '<span>第 ' + imgInfo.pageNum + ' / ' + imgInfo.totalPages + ' 页（' + imgInfo.width + '×' + imgInfo.height + ' px · 200 DPI）</span>';
      var dlBtn = document.createElement('button');
      dlBtn.type = 'button';
      dlBtn.className = 'btn btn-secondary';
      dlBtn.style.padding = '4px 10px';
      dlBtn.style.fontSize = '12px';
      dlBtn.textContent = '下载 PNG';
      dlBtn.onclick = function () {
        var a = document.createElement('a');
        a.href = imgInfo.dataUrl;
        a.download = imgInfo.filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
      };
      meta.appendChild(dlBtn);
      item.appendChild(img);
      item.appendChild(meta);
      list.appendChild(item);
    });
    $('imagePreviewModal').classList.remove('hidden');
  }

  async function handleExportZitieImage() {
    if (!currentZitieContext.items || currentZitieContext.items.length === 0) {
      showNotice('zt-status-msg', '当前没有可导出的汉字，请先选择课程或输入汉字。', 'warn');
      return;
    }
    if (!window.ImageExporter) {
      showNotice('zt-status-msg', '高清图片引擎未加载，请刷新页面后重试。', 'error');
      return;
    }
    var btn = $('zt-export-img');
    if (btn) btn.disabled = true;
    showNotice('zt-status-msg', '正在本地生成 200 DPI 高清 A4 字帖图片...', 'info');
    try {
      var imgs = await ImageExporter.exportZitieImages({
        title: currentZitieContext.title,
        subtitle: currentZitieContext.subtitle,
        items: currentZitieContext.items,
        gridType: $('zt-grid-type').value,
        mode: $('zt-mode').value
      });
      openImagePreviewModal('高清 A4 生字帖（手机长按保存）', imgs);
      showNotice('zt-status-msg', '已生成 ' + imgs.length + ' 张 200 DPI 高清 A4 图片（1654×2339 px），手机端可长按保存直接打印。', 'success');
    } catch (e) {
      showNotice('zt-status-msg', e.message || '生成高清图片失败。', 'error');
    } finally {
      if (btn) btn.disabled = false;
    }
  }
  window.handleExportZitieImage = handleExportZitieImage;

  // ----------------------------------------------------
  // 4. 口算练习模块
  // ----------------------------------------------------
  function populateMathTypes() {
    var sel = $('math-type');
    if (!sel) return;
    sel.innerHTML = '';
    var groups = {};
    MathEngine.MATH_TYPES.forEach(function (t) {
      if (!groups[t.group]) {
        var og = document.createElement('optgroup');
        og.label = t.group;
        groups[t.group] = og;
        sel.appendChild(og);
      }
      var opt = document.createElement('option');
      opt.value = t.id;
      opt.textContent = t.label;
      if (t.id === '1-add-20') opt.selected = true;
      groups[t.group].appendChild(opt);
    });
  }

  function generateMathProblems() {
    var type = $('math-type').value;
    var count = Number.parseInt($('math-count').value, 10);
    if (Number.isNaN(count) || count <= 0) count = 30;

    try {
      currentMathMeta = MathEngine.getTypeMeta(type);
      currentMathProblems = MathEngine.generateMathSet(type, count);
    } catch (e) {
      currentMathProblems = [];
      showNotice('math-status-msg', e.message, 'error');
      return;
    }

    showNotice('math-status-msg', '');
    $('math-type-desc').textContent = '题型说明：' + currentMathMeta.label + ' — ' + currentMathMeta.desc;
    $('math-sheet-title').textContent = '小学数学口算练习：' + currentMathMeta.label + '（' + count + '题）';
    $('math-sheet-desc').textContent = currentMathMeta.desc;
    $('math-score-target').textContent = '对题：____ / ' + count;
    $('math-answer-title').textContent = '口算参考答案卡：' + currentMathMeta.label + '（' + count + '题）';
    $('math-answer-target').textContent = '正确：____ / ' + count;

    var grid = $('math-problems-grid');
    grid.className = 'math-grid mono' + (currentMathMeta.columns === 3 ? ' cols-3' : '');
    grid.innerHTML = '';

    currentMathProblems.forEach(function (p, i) {
      var item = document.createElement('div');
      item.className = 'math-item';
      item.innerHTML = '<span class="math-idx">' + (i + 1) + '.</span>'
        + '<span class="math-expr">' + escapeHtml(p.expr) + ' =</span>'
        + '<span class="math-blank"></span>';
      grid.appendChild(item);
    });

    var ansGrid = $('math-answers-grid');
    ansGrid.innerHTML = '';
    currentMathProblems.forEach(function (p, i) {
      var a = document.createElement('div');
      a.innerHTML = '<span class="text-muted">' + (i + 1) + '.</span> <b>' + escapeHtml(String(p.ans)) + '</b>';
      ansGrid.appendChild(a);
    });
  }
  window.generateMathProblems = generateMathProblems;

  function toggleAnswers() {
    var show = $('math-show-answers').checked;
    var card = $('math-answers-card');
    if (show) card.classList.remove('hidden');
    else card.classList.add('hidden');
  }
  window.toggleAnswers = toggleAnswers;

  async function handleExportMathQuestionsPdf() {
    if (currentMathProblems.length === 0) return;
    var btn = $('math-export-q-pdf');
    btn.disabled = true;
    showNotice('math-status-msg', '正在本地生成口算练习题 A4 PDF（不含答案）...', 'info');
    try {
      var bytes = await PdfExporter.exportMathQuestionsPdf({
        title: '口算练习：' + currentMathMeta.label + '（' + currentMathProblems.length + '题）',
        subtitle: currentMathMeta.desc + '（学生用，不含答案）',
        problems: currentMathProblems,
        columns: currentMathMeta.columns
      });
      var res = PdfExporter.downloadPdfBytes(bytes, '口算练习-' + currentMathMeta.id + '-' + currentMathProblems.length + '题.pdf');
      if (res.ok) {
        var extra = res.isWeChat ? '（检测到微信浏览器：若下载受限，请在系统浏览器打开后重试。）' : '';
        showNotice('math-status-msg', '已导出学生用口算练习题 PDF（' + Math.round(bytes.length / 1024) + ' KB，不含答案）。' + extra, 'success');
      } else {
        showNotice('math-status-msg', res.message, 'warn');
      }
    } catch (e) {
      showNotice('math-status-msg', e.message || '导出失败', 'error');
    } finally {
      btn.disabled = false;
    }
  }
  window.handleExportMathQuestionsPdf = handleExportMathQuestionsPdf;

  async function handleExportMathAnswersPdf() {
    if (currentMathProblems.length === 0) return;
    var btn = $('math-export-a-pdf');
    btn.disabled = true;
    showNotice('math-status-msg', '正在本地生成独立口算答案卡 A4 PDF...', 'info');
    try {
      var bytes = await PdfExporter.exportMathAnswersPdf({
        title: '口算答案卡：' + currentMathMeta.label + '（' + currentMathProblems.length + '题）',
        problems: currentMathProblems
      });
      var res = PdfExporter.downloadPdfBytes(bytes, '口算答案-' + currentMathMeta.id + '-' + currentMathProblems.length + '题.pdf');
      if (res.ok) {
        var extra = res.isWeChat ? '（检测到微信浏览器：若下载受限，请在系统浏览器打开后重试。）' : '';
        showNotice('math-status-msg', '已导出独立分页答案卡 PDF（' + Math.round(bytes.length / 1024) + ' KB）。' + extra, 'success');
      } else {
        showNotice('math-status-msg', res.message, 'warn');
      }
    } catch (e) {
      showNotice('math-status-msg', e.message || '导出失败', 'error');
    } finally {
      btn.disabled = false;
    }
  }
  window.handleExportMathAnswersPdf = handleExportMathAnswersPdf;

  async function handleExportMathQuestionsImage() {
    if (currentMathProblems.length === 0 || !window.ImageExporter) return;
    var btn = $('math-export-q-img');
    if (btn) btn.disabled = true;
    showNotice('math-status-msg', '正在本地生成 200 DPI 高清口算练习题 A4 图片...', 'info');
    try {
      var imgs = await ImageExporter.exportMathQuestionsImages({
        title: '口算练习：' + currentMathMeta.label + '（' + currentMathProblems.length + '题）',
        subtitle: currentMathMeta.desc + '（学生用，不含答案）',
        problems: currentMathProblems,
        columns: currentMathMeta.columns
      });
      openImagePreviewModal('高清 A4 口算练习题（不含答案）', imgs);
      showNotice('math-status-msg', '已生成 ' + imgs.length + ' 张口算练习题高清 A4 图片（手机长按保存直接打印）。', 'success');
    } catch (e) {
      showNotice('math-status-msg', e.message || '生成高清图片失败。', 'error');
    } finally {
      if (btn) btn.disabled = false;
    }
  }
  window.handleExportMathQuestionsImage = handleExportMathQuestionsImage;

  async function handleExportMathAnswersImage() {
    if (currentMathProblems.length === 0 || !window.ImageExporter) return;
    var btn = $('math-export-a-img');
    if (btn) btn.disabled = true;
    showNotice('math-status-msg', '正在本地生成 200 DPI 高清口算答案卡 A4 图片...', 'info');
    try {
      var imgs = await ImageExporter.exportMathAnswersImages({
        title: '口算答案卡：' + currentMathMeta.label + '（' + currentMathProblems.length + '题）',
        problems: currentMathProblems
      });
      openImagePreviewModal('高清 A4 口算参考答案卡', imgs);
      showNotice('math-status-msg', '已生成 ' + imgs.length + ' 张独立答案卡高清 A4 图片（手机长按保存）。', 'success');
    } catch (e) {
      showNotice('math-status-msg', e.message || '生成高清图片失败。', 'error');
    } finally {
      if (btn) btn.disabled = false;
    }
  }
  window.handleExportMathAnswersImage = handleExportMathAnswersImage;

  // ----------------------------------------------------
  // 5. 音频播放与报听写助手
  // ----------------------------------------------------
  var activePlayCancel = null;

  function stopAllAudio() {
    previewToken += 1;
    if (activePlayCancel) {
      try { activePlayCancel(); } catch (_e) {}
      activePlayCancel = null;
    }
    if (currentAudioEl) {
      try {
        currentAudioEl.onended = null;
        currentAudioEl.onerror = null;
        currentAudioEl.pause();
        currentAudioEl.currentTime = 0;
      } catch (_e) {}
      currentAudioEl = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch (_e) {}
    }
  }

  var spriteBufferCache = {};
  var sharedAudioCtx = null;
  var audioUnlocked = false;
  var MAX_CACHED_SPRITES = 2;

  function getAudioContext() {
    if (!sharedAudioCtx) {
      var Ctor = window.AudioContext || window.webkitAudioContext;
      if (!Ctor) throw new Error('浏览器不支持音频播放');
      sharedAudioCtx = new Ctor();
    }
    return sharedAudioCtx;
  }

  function resumeAudioContext(ctx) {
    if (!ctx.resume) return Promise.resolve();
    if (ctx.state === 'running') return Promise.resolve();
    return Promise.resolve(ctx.resume());
  }

  // iOS requires the audio context to be activated during the user's gesture.
  function unlockAudioFromGesture() {
    try {
      var ctx = getAudioContext();
      if (!audioUnlocked) {
        var silent = ctx.createBuffer(1, 1, 22050);
        var node = ctx.createBufferSource();
        node.buffer = silent;
        node.connect(ctx.destination);
        node.onended = function () {
          try { node.disconnect(); } catch (_e) {}
        };
        node.start(0);
        audioUnlocked = true;
      }
      if (ctx.state !== 'running') {
        resumeAudioContext(ctx).catch(function () { audioUnlocked = false; });
      }
    } catch (_e) {
      audioUnlocked = false;
    }
  }

  if (typeof document !== 'undefined') {
    ['touchend', 'click', 'keydown'].forEach(function (name) {
      document.addEventListener(name, unlockAudioFromGesture, true);
    });
  }

  function decodeSprite(url) {
    var cached;
    if (spriteBufferCache[url]) {
      cached = spriteBufferCache[url];
      delete spriteBufferCache[url];
      spriteBufferCache[url] = cached;
      return cached;
    }
    cached = fetch(url).then(function (res) {
      if (!res.ok) throw new Error('本地音频加载失败');
      return res.arrayBuffer();
    }).then(function (buf) {
      var ctx = getAudioContext();
      return new Promise(function (resolve, reject) {
        var ret = ctx.decodeAudioData(buf, resolve, reject);
        if (ret && typeof ret.then === 'function') ret.then(resolve, reject);
      });
    });
    spriteBufferCache[url] = cached;
    var keys = Object.keys(spriteBufferCache);
    while (keys.length > MAX_CACHED_SPRITES) {
      delete spriteBufferCache[keys.shift()];
    }
    cached.catch(function () {
      if (spriteBufferCache[url] === cached) delete spriteBufferCache[url];
    });
    return cached;
  }

  function playLocalAudioOnce(url, isCurrent) {
    return new Promise(function (resolve, reject) {
      if (!url) {
        reject(new Error('无内置音频'));
        return;
      }
      if (!isCurrent()) {
        reject(new Error('CANCELLED'));
        return;
      }
      var spriteMap = (typeof window !== 'undefined' && window.AUDIO_SPRITE_MAP) ? window.AUDIO_SPRITE_MAP : null;
      var sprite = spriteMap ? spriteMap[url] : null;
      if (!sprite) {
        reject(new Error('本地音频加载失败'));
        return;
      }
      var spriteUrl = sprite[0];
      var clipStart = sprite[1];
      var clipDuration = sprite[2];
      var source = null;
      var settled = false;
      var handle = {
        pause: function () {
          if (source) {
            try { source.onended = null; source.stop(); } catch (_e) {}
            try { source.disconnect(); source.buffer = null; } catch (_e) {}
            source = null;
          }
        }
      };
      currentAudioEl = handle;
      var watchdog = setTimeout(function () {
        if (!settled) {
          settled = true;
          handle.pause();
          if (currentAudioEl === handle) currentAudioEl = null;
          reject(new Error('本地音频播放超时'));
        }
      }, 10000);

      activePlayCancel = function () {
        if (!settled) {
          settled = true;
          clearTimeout(watchdog);
          handle.pause();
          if (currentAudioEl === handle) currentAudioEl = null;
          reject(new Error('CANCELLED'));
        }
      };

      decodeSprite(spriteUrl).then(function (buffer) {
        if (settled) return;
        if (!isCurrent()) {
          settled = true;
          clearTimeout(watchdog);
          if (currentAudioEl === handle) currentAudioEl = null;
          reject(new Error('CANCELLED'));
          return;
        }
        var ctx = getAudioContext();
        var begin = function () {
          if (settled) return;
          if (!isCurrent()) {
            settled = true;
            clearTimeout(watchdog);
            if (currentAudioEl === handle) currentAudioEl = null;
            reject(new Error('CANCELLED'));
            return;
          }
          if (ctx.state !== 'running') {
            settled = true;
            clearTimeout(watchdog);
            if (currentAudioEl === handle) currentAudioEl = null;
            reject(new Error('浏览器阻止了音频播放，请再次点击试听或开始'));
            return;
          }
          source = ctx.createBufferSource();
          source.buffer = buffer;
          source.connect(ctx.destination);
          source.onended = function () {
            if (settled) return;
            settled = true;
            clearTimeout(watchdog);
            if (currentAudioEl === handle) currentAudioEl = null;
            try { source.disconnect(); source.buffer = null; } catch (_e) {}
            resolve();
          };
          var offset = Math.max(0, clipStart);
          var duration = Math.max(0.05, clipDuration);
          if (offset >= buffer.duration) {
            settled = true;
            clearTimeout(watchdog);
            reject(new Error('本地音频加载失败'));
            return;
          }
          if (offset + duration > buffer.duration) duration = Math.max(0.05, buffer.duration - offset);
          source.start(0, offset, duration);
        };
        if (ctx.state !== 'running' && ctx.resume) {
          resumeAudioContext(ctx).then(begin, function () {
            if (settled) return;
            settled = true;
            clearTimeout(watchdog);
            handle.pause();
            if (currentAudioEl === handle) currentAudioEl = null;
            reject(new Error('浏览器阻止了音频播放，请再次点击试听或开始'));
          });
        } else {
          begin();
        }
      }).catch(function (err) {
        if (settled) return;
        settled = true;
        clearTimeout(watchdog);
        if (currentAudioEl === handle) currentAudioEl = null;
        reject(err || new Error('本地音频加载失败'));
      });
    });
  }

  function playSpeechOnce(text, isCurrent) {
    return new Promise(function (resolve, reject) {
      if (typeof window === 'undefined' || !('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') {
        reject(new Error('浏览器不支持语音合成'));
        return;
      }
      if (!isCurrent()) {
        reject(new Error('CANCELLED'));
        return;
      }
      var voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
      var zhVoice = voices.find(function (v) { return /^zh(-|_)?(CN|Hans)?/i.test(v.lang || ''); }) || null;
      if (voices.length > 0 && !zhVoice) {
        reject(new Error('未检测到中文语音包'));
        return;
      }

      var settled = false;
      var watchdog = setTimeout(function () {
        if (!settled) {
          settled = true;
          try { window.speechSynthesis.cancel(); } catch (_e) {}
          reject(new Error('浏览器语音播报未响应'));
        }
      }, 10000);

      activePlayCancel = function () {
        if (!settled) {
          settled = true;
          clearTimeout(watchdog);
          try { window.speechSynthesis.cancel(); } catch (_e) {}
          reject(new Error('CANCELLED'));
        }
      };

      var utt = new SpeechSynthesisUtterance(text);
      utt.lang = 'zh-CN';
      utt.rate = 0.85;
      utt.pitch = 1.0;
      if (zhVoice) utt.voice = zhVoice;

      utt.onend = function () {
        if (settled) return;
        settled = true;
        clearTimeout(watchdog);
        resolve();
      };
      utt.onerror = function () {
        if (settled) return;
        settled = true;
        clearTimeout(watchdog);
        reject(new Error('浏览器语音播报失败'));
      };

      try {
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(utt);
      } catch (_e) {
        if (!settled) {
          settled = true;
          clearTimeout(watchdog);
          reject(new Error('无法启动浏览器语音'));
        }
      }
    });
  }

  function waitMs(ms, isCurrent) {
    return new Promise(function (resolve, reject) {
      var tid = setTimeout(function () {
        if (!isCurrent()) reject(new Error('CANCELLED'));
        else resolve();
      }, ms);
      var prevCancel = activePlayCancel;
      activePlayCancel = function () {
        clearTimeout(tid);
        if (prevCancel) prevCancel();
        reject(new Error('CANCELLED'));
      };
    });
  }

  async function speakItemWithFallback(item, repeatCount, isCurrent, onDone, onError) {
    var promptText = item.prompt || item.char;
    for (var r = 0; r < repeatCount; r++) {
      if (!isCurrent()) return;
      var played = false;
      var lastErr = '';

      // 1. Prefer built-in local Mandarin MP3
      if (item.audio) {
        try {
          await playLocalAudioOnce(item.audio, isCurrent);
          played = true;
        } catch (err) {
          if (err && err.message === 'CANCELLED') return;
          lastErr = err ? err.message : '本地音频不可用';
        }
      }

      // 2. Fallback to browser Web Speech API
      if (!played && isCurrent()) {
        try {
          await playSpeechOnce(promptText, isCurrent);
          played = true;
        } catch (err2) {
          if (err2 && err2.message === 'CANCELLED') return;
          lastErr = (lastErr ? lastErr + '；' : '') + (err2 ? err2.message : '浏览器语音不可用');
        }
      }

      if (!played) {
        if (!isCurrent()) return;
        onError('音频不可用（' + (lastErr || '无法播放') + '）。已自动暂停，请检查音量/浏览器权限，或勾选下方「家长手动报读模式」。');
        return;
      }

      if (r < repeatCount - 1 && isCurrent()) {
        try {
          await waitMs(1100, isCurrent);
        } catch (_c) {
          return;
        }
      }
    }
    if (isCurrent()) onDone();
  }

  function renderDictationUI(snap) {
    var d = snap.display;
    $('dic-progress-text').textContent = d.progressText;
    $('dic-current-display').textContent = d.headline;
    $('dic-status-sub').textContent = d.subText;
    $('dic-progress-bar').style.width = d.progressPct + '%';
    $('dic-screen').setAttribute('aria-label', d.ariaLabel);

    var playBtn = $('dic-play-btn');
    var playLabel = $('dic-play-label');
    var iconHost = playBtn.querySelector('svg');
    function setPlayIcon(name) {
      if (!window.LocalIcons || !iconHost) return;
      var nextIcon = LocalIcons.createSvg(name, 'icon-sm');
      if (nextIcon && iconHost.parentNode) {
        iconHost.parentNode.replaceChild(nextIcon, iconHost);
        iconHost = nextIcon;
      }
    }
    if (snap.status === 'playing') {
      playLabel.textContent = '暂停听写';
      playBtn.className = 'btn btn-amber btn-lg';
      setPlayIcon('pause');
    } else if (snap.status === 'paused') {
      playLabel.textContent = '继续听写';
      playBtn.className = 'btn btn-emerald btn-lg';
      setPlayIcon('play');
    } else if (snap.status === 'finished') {
      playLabel.textContent = '重新开始';
      playBtn.className = 'btn btn-emerald btn-lg';
      setPlayIcon('play');
    } else {
      playLabel.textContent = '开始报听写';
      playBtn.className = 'btn btn-emerald btn-lg';
      setPlayIcon('play');
    }

    // 听写进行中禁用「试听发音」，防止打断播放后状态卡在“正在朗读”
    var previewBtn = $('dic-preview-btn');
    if (previewBtn) {
      previewBtn.disabled = (snap.status === 'playing');
      previewBtn.title = snap.status === 'playing' ? '请先暂停听写再试听' : '试听当前课程首词发音';
    }

    // Audio error banner
    var errBox = $('dic-audio-error');
    if (d.audioError) {
      errBox.textContent = d.audioError;
      errBox.classList.remove('hidden');
    } else {
      errBox.classList.add('hidden');
      errBox.textContent = '';
    }

    // Parent manual reading panel (ONLY when explicitly enabled by parent)
    var parentPanel = $('dic-parent-panel');
    if (d.parentManualMode && d.parentCurrentItem) {
      var pi = d.parentCurrentItem;
      parentPanel.innerHTML = '<strong>【家长报读提示 · 请勿展示给孩子】</strong> 第 '
        + (snap.index + 1) + ' 题：'
        + '<span class="kaiti-font" style="font-size:20px;font-weight:700;margin:0 6px;">' + escapeHtml(pi.char) + '</span>'
        + (pi.pinyin ? '<span class="mono">(' + escapeHtml(pi.pinyin) + ')</span> ' : '')
        + (pi.prompt ? '<span>组词：' + escapeHtml(pi.prompt) + '</span>' : '');
      parentPanel.classList.remove('hidden');
    } else {
      parentPanel.classList.add('hidden');
      parentPanel.innerHTML = '';
    }

    // Post-dictation ordered answer review
    var reviewBox = $('dic-answer-review');
    var ansList = $('dic-answer-list');
    if (d.revealAnswers && d.answers.length > 0) {
      var currentMistakes = new Set(mistakeStore.getAll());
      ansList.innerHTML = '';
      d.answers.forEach(function (ans) {
        var row = document.createElement('label');
        var checked = currentMistakes.has(ans.char);
        row.className = 'dic-answer-item' + (checked ? ' is-mistake' : '');
        row.innerHTML = '<span><b class="text-muted">' + ans.number + '.</b> '
          + '<span class="kaiti-font" style="font-size:18px;font-weight:700;">' + escapeHtml(ans.char) + '</span> '
          + (ans.pinyin ? '<span class="mono text-xs text-muted">' + escapeHtml(ans.pinyin) + '</span>' : '')
          + (ans.phrase ? '<div class="text-xs text-muted">' + escapeHtml(ans.phrase) + '</div>' : '')
          + '</span>'
          + '<input type="checkbox" ' + (checked ? 'checked' : '') + ' aria-label="标记第' + ans.number + '题为错词">';
        row.querySelector('input').addEventListener('change', function (ev) {
          if (ev.target.checked) {
            var fullItem = dictation.getItems()[ans.number - 1] || ans;
            mistakeStore.add({
              char: fullItem.char,
              pinyin: fullItem.pinyin || '',
              phrase: fullItem.phrase || '',
              prompt: fullItem.prompt || fullItem.char,
              audio: fullItem.audio || '',
              volumeId: currentDicContext.volumeId || '',
              volumeLabel: currentDicContext.volumeLabel || '',
              lessonId: currentDicContext.lessonId || '',
              lessonTitle: currentDicContext.lessonTitle || ''
            });
          } else {
            mistakeStore.remove(ans.char);
          }
          row.classList.toggle('is-mistake', ev.target.checked);
          renderMistakeBox(snap);
        });
        ansList.appendChild(row);
      });
      reviewBox.classList.remove('hidden');
    } else {
      reviewBox.classList.add('hidden');
      ansList.innerHTML = '';
    }

    renderMistakeBox(snap);
  }

  function renderMistakeBox(snap) {
    var box = $('dic-mistake-box');
    var collapsed = $('dic-mistake-collapsed');
    var hiddenNote = $('dic-mistake-hidden-note');
    var tags = $('dic-mistake-tags');
    var countEl = $('dic-mistake-count');
    var expandBtn = $('dic-mistake-expand-btn');
    var collapseBtn = $('dic-mistake-collapse-btn');
    var list = mistakeStore.getAll();
    var isActive = snap.status === 'playing' || snap.status === 'paused';

    // Always clear mistake tags DOM when hidden or collapsed to prevent DOM / screen-reader leakage
    function clearMistakeDom() {
      tags.innerHTML = '';
      countEl.textContent = '0';
      box.setAttribute('aria-hidden', 'true');
    }

    if (isActive && list.length > 0) {
      clearMistakeDom();
      box.classList.add('hidden');
      if (collapsed) collapsed.classList.add('hidden');
      hiddenNote.classList.remove('hidden');
      return;
    }

    hiddenNote.classList.add('hidden');
    if (list.length === 0) {
      clearMistakeDom();
      box.classList.add('hidden');
      if (collapsed) collapsed.classList.add('hidden');
      return;
    }

    // idle 状态下默认收起错词本，由家长主动点击展开；finished 状态自动展开供核对
    var shouldShow = (snap.status === 'finished') || mistakeExpanded;
    if (!shouldShow) {
      clearMistakeDom();
      box.classList.add('hidden');
      if (collapsed) {
        collapsed.classList.remove('hidden');
        if (expandBtn) expandBtn.textContent = '展开本机错词本（' + list.length + ' 个）';
      }
      return;
    }

    if (collapsed) collapsed.classList.add('hidden');
    box.removeAttribute('aria-hidden');
    box.classList.remove('hidden');
    if (collapseBtn) collapseBtn.classList.toggle('hidden', snap.status === 'finished');
    countEl.textContent = String(list.length);
    var storageNote = $('dic-mistake-storage-note');
    var warn = mistakeStore.getWarning ? mistakeStore.getWarning() : '';
    if (!mistakeStore.isPersistent() || warn) {
      storageNote.textContent = warn || '当前环境禁用本地存储，错字仅在本次页面有效。';
      storageNote.classList.remove('hidden');
    } else if (mistakeStore.getBackend && mistakeStore.getBackend() === 'xhs') {
      storageNote.textContent = '已启用小红书小工具官方存储持久保存错字本。';
      storageNote.classList.remove('hidden');
    } else {
      storageNote.textContent = '';
      storageNote.classList.add('hidden');
    }

    var records = mistakeStore.getRecords ? mistakeStore.getRecords() : list.map(function (w) { return { char: w, wrongCount: 1, lastWrongDate: '' }; });
    tags.innerHTML = '';
    records.forEach(function (rec) {
      var card = document.createElement('div');
      card.className = 'mistake-card';

      var top = document.createElement('div');
      top.className = 'mistake-card-top';
      var chSpan = document.createElement('span');
      chSpan.className = 'mistake-card-char kaiti-font';
      chSpan.textContent = rec.char;
      var pySpan = document.createElement('span');
      pySpan.className = 'mono text-xs text-muted';
      pySpan.textContent = rec.pinyin || '';
      top.appendChild(chSpan);
      top.appendChild(pySpan);

      var meta = document.createElement('div');
      meta.className = 'mistake-card-meta';
      var parts = [];
      if (rec.phrase) parts.push('组词：' + rec.phrase);
      if (rec.volumeLabel || rec.lessonTitle) {
        parts.push((rec.volumeLabel ? rec.volumeLabel + ' ' : '') + (rec.lessonTitle || ''));
      }
      parts.push('错 ' + (rec.wrongCount || 1) + ' 次' + (rec.lastWrongDate ? ' · ' + rec.lastWrongDate : ''));
      meta.textContent = parts.join('\n');
      meta.style.whiteSpace = 'pre-line';

      var actions = document.createElement('div');
      actions.className = 'mistake-card-actions';
      var rm = document.createElement('button');
      rm.type = 'button';
      rm.className = 'mistake-mastered-btn';
      rm.textContent = '已掌握 · 移除';
      rm.setAttribute('aria-label', '标记已掌握并移除 ' + rec.char);
      rm.onclick = function () {
        mistakeStore.remove(rec.char);
        renderDictationUI(dictation.getSnapshot());
      };
      actions.appendChild(rm);

      card.appendChild(top);
      card.appendChild(meta);
      card.appendChild(actions);
      tags.appendChild(card);
    });
  }

  function toggleMistakeExpand(expand) {
    mistakeExpanded = Boolean(expand);
    renderMistakeBox(dictation.getSnapshot());
  }
  window.toggleMistakeExpand = toggleMistakeExpand;

  function onDicGradeChange() {
    var g = $('dic-grade').value;
    var customBox = $('dic-custom-box');
    if (g === 'custom') customBox.classList.remove('hidden');
    else customBox.classList.add('hidden');
    populateLessonSelect(g, 'dic-lesson');
    loadDicWords();
  }
  window.onDicGradeChange = onDicGradeChange;

  function onDicConfigChange() {
    dictation.configure({
      repeatCount: $('dic-repeat').value,
      intervalSeconds: $('dic-interval').value
    });
  }
  window.onDicConfigChange = onDicConfigChange;

  function loadDicWords() {
    mistakeExpanded = false; // 切课回到 idle 后默认重新收起错词本
    var g = $('dic-grade').value;
    var items = [];
    if (g === 'custom') {
      currentDicContext = { volumeId: 'custom', volumeLabel: '自定义', lessonId: 'custom', lessonTitle: '自定义听写' };
      items = DictationEngine.parseCustomDictationWords($('dic-custom-words').value);
    } else {
      var vol = TEXTBOOK_HELPERS.getVolumeById(g);
      var lessons = TEXTBOOK_HELPERS.getLessonsByVolume(g);
      var idx = Number.parseInt($('dic-lesson').value, 10);
      var cur = Number.isNaN(idx) ? lessons[0] : (lessons[idx] || lessons[0]);
      currentDicContext = {
        volumeId: vol ? vol.id : g,
        volumeLabel: vol ? vol.label : '',
        lessonId: cur ? cur.id : '',
        lessonTitle: cur ? cur.lessonTitle : ''
      };
      items = cur ? cur.items.slice() : [];
    }
    dictation.configure({
      repeatCount: $('dic-repeat').value,
      intervalSeconds: $('dic-interval').value
    });
    dictation.setItems(items);
  }
  window.loadDicWords = loadDicWords;

  function toggleDictation() {
    onDicConfigChange();
    dictation.toggle();
  }
  window.toggleDictation = toggleDictation;

  function dicPrev() { dictation.prev(); }
  window.dicPrev = dicPrev;

  function dicNext() { dictation.next(); }
  window.dicNext = dicNext;

  function dicReplayCurrent() {
    onDicConfigChange();
    dictation.replay();
  }
  window.dicReplayCurrent = dicReplayCurrent;

  function dicFinishNow() { dictation.finish(); }
  window.dicFinishNow = dicFinishNow;

  function onToggleParentManualMode() {
    dictation.setParentManualMode($('dic-parent-manual-toggle').checked);
  }
  window.onToggleParentManualMode = onToggleParentManualMode;

  async function dicPreviewAudio() {
    // 若听写正在进行，先显式暂停并同步状态，绝不能只 cancel 音频而把界面卡在“正在朗读”
    if (dictation && dictation.getSnapshot().status === 'playing') {
      dictation.pause();
    }
    stopAllAudio();
    var myToken = ++previewToken;
    var items = dictation.getItems();
    var sample = items.length > 0 ? items[0] : null;
    var errBox = $('dic-audio-error');
    var isCurrent = function () { return myToken === previewToken; };
    try {
      if (sample && sample.audio) {
        await playLocalAudioOnce(sample.audio, isCurrent);
      } else {
        await playSpeechOnce('春天', isCurrent);
      }
      if (!isCurrent()) return;
      errBox.classList.add('hidden');
      errBox.textContent = '';
    } catch (err) {
      if (!isCurrent() || (err && err.message === 'CANCELLED')) return;
      errBox.textContent = '试听失败：' + (err.message || '音频不可用') + '。请检查设备音量或使用「家长手动报读模式」。';
      errBox.classList.remove('hidden');
    }
  }
  window.dicPreviewAudio = dicPreviewAudio;

  function clearAllMistakes() {
    mistakeStore.clear();
    var aiBox = $('dic-ai-story-box');
    if (aiBox) { aiBox.classList.add('hidden'); aiBox.textContent = ''; }
    renderDictationUI(dictation.getSnapshot());
  }
  window.clearAllMistakes = clearAllMistakes;

  function exportMistakeToZitie() {
    var records = mistakeStore.getRecords ? mistakeStore.getRecords() : [];
    if (records.length === 0) return;
    mistakeZitieItems = records.map(function (r) {
      return { char: r.char, pinyin: r.pinyin || '', phrase: r.phrase || '', prompt: r.prompt || r.char };
    });
    switchTab('zitie');
    $('zt-grade').value = 'custom';
    $('zt-custom-wrap').classList.remove('hidden');
    populateLessonSelect('custom', 'zt-lesson');
    $('zt-custom-text').value = records.map(function (r) { return r.char; }).join(' ');
    renderZitie();
  }
  window.exportMistakeToZitie = exportMistakeToZitie;

  function startMistakeRetest() {
    var records = mistakeStore.getRecords ? mistakeStore.getRecords() : [];
    if (records.length === 0) return;
    mistakeExpanded = false;
    var aiBox = $('dic-ai-story-box');
    if (aiBox) { aiBox.classList.add('hidden'); aiBox.textContent = ''; }
    currentDicContext = { volumeId: 'mistake', volumeLabel: '错字本', lessonId: 'retest', lessonTitle: '专项复测' };
    var retestItems = records.map(function (r) {
      return {
        char: r.char,
        pinyin: r.pinyin || '',
        phrase: r.phrase || '',
        prompt: r.prompt || r.char,
        audio: r.audio || ''
      };
    });
    dictation.configure({
      repeatCount: $('dic-repeat').value,
      intervalSeconds: $('dic-interval').value
    });
    dictation.setItems(retestItems);
    $('dic-status-sub').textContent = '错字专项复测共 ' + retestItems.length + ' 题已就绪，点击「开始报听写」';
  }
  window.startMistakeRetest = startMistakeRetest;

  async function generateMistakeAiStory() {
    var box = $('dic-ai-story-box');
    var btn = $('dic-ai-story-btn');
    if (!box) return;
    if (!window.XhsBridge) {
      box.textContent = '该功能在小红书小工具内免费可用';
      box.classList.remove('hidden');
      return;
    }
    var words = mistakeStore.getAll();
    if (btn) btn.disabled = true;
    box.textContent = '正在尝试生成情景小短文...';
    box.classList.remove('hidden');
    try {
      var res = await XhsBridge.generateMistakeStory(words);
      if (res.ok) {
        box.innerHTML = '<b>错字情景小短文（' + escapeHtml(res.words.join('、')) + '）：</b><div style="margin-top:4px;">'
          + escapeHtml(res.story) + '</div><div class="text-xs text-muted" style="margin-top:4px;">'
          + escapeHtml(res.note) + '</div>';
      } else {
        box.textContent = res.message || XhsBridge.FALLBACK_AI_MSG;
      }
    } catch (_e) {
      box.textContent = XhsBridge.FALLBACK_AI_MSG;
    } finally {
      if (btn) btn.disabled = false;
    }
  }
  window.generateMistakeAiStory = generateMistakeAiStory;

  function handleRewardAuthor() {
    if (!window.XhsBridge) return;
    XhsBridge.triggerReward();
  }
  window.handleRewardAuthor = handleRewardAuthor;

  // ----------------------------------------------------
  // 6. 数学概念具象化实验室
  // ----------------------------------------------------
  function updateClockFromSlider() {
    var totalMin = Number.parseInt($('clock-slider').value, 10) || 0;
    var hours = Math.floor(totalMin / 60) % 12;
    var minutes = totalMin % 60;
    var hh = String(hours === 0 ? 12 : hours).padStart(2, '0');
    var mm = String(minutes).padStart(2, '0');
    $('clock-time-text').textContent = hh + ':' + mm;

    var minuteAngle = minutes * 6;
    var hourAngle = (hours + minutes / 60) * 30;
    var diff = Math.abs(minuteAngle - hourAngle);
    if (diff > 180) diff = 360 - diff;
    diff = Math.round(diff);

    var desc = diff + '°';
    if (diff === 90) desc += ' (直角)';
    else if (diff === 0) desc += ' (重合)';
    else if (diff < 90) desc += ' (锐角)';
    else if (diff === 180) desc += ' (平角)';
    else desc += ' (钝角)';
    $('clock-angle-text').textContent = desc;

    $('clock-hour-hand').setAttribute('transform', 'rotate(' + hourAngle + ' 100 100)');
    $('clock-minute-hand').setAttribute('transform', 'rotate(' + minuteAngle + ' 100 100)');
  }
  window.updateClockFromSlider = updateClockFromSlider;

  function updateFraction() {
    var denom = Number.parseInt($('frac-denom').value, 10) || 4;
    var numInput = $('frac-num');
    numInput.max = String(denom);
    if (Number.parseInt(numInput.value, 10) > denom) numInput.value = String(denom);
    var num = Number.parseInt(numInput.value, 10) || 1;

    $('frac-denom-text').textContent = denom + ' 份';
    $('frac-num-text').textContent = num + ' 份';
    $('frac-display-val').textContent = num + ' / ' + denom;
    $('frac-percent-val').textContent = Math.round((num / denom) * 100) + '%';

    var svg = $('fraction-svg');
    svg.innerHTML = '';
    var cx = 100, cy = 100, r = 85;
    for (var i = 0; i < denom; i++) {
      var sA = (i * 360 / denom) - 90;
      var eA = ((i + 1) * 360 / denom) - 90;
      var x1 = cx + r * Math.cos(Math.PI * sA / 180);
      var y1 = cy + r * Math.sin(Math.PI * sA / 180);
      var x2 = cx + r * Math.cos(Math.PI * eA / 180);
      var y2 = cy + r * Math.sin(Math.PI * eA / 180);
      var largeArc = (eA - sA > 180) ? 1 : 0;
      var path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('d', 'M ' + cx + ' ' + cy + ' L ' + x1 + ' ' + y1 + ' A ' + r + ' ' + r + ' 0 ' + largeArc + ' 1 ' + x2 + ' ' + y2 + ' Z');
      path.setAttribute('fill', i < num ? '#10b981' : '#f1f5f9');
      path.setAttribute('stroke', '#ffffff');
      path.setAttribute('stroke-width', '2');
      svg.appendChild(path);
    }
    var dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    dot.setAttribute('cx', String(cx));
    dot.setAttribute('cy', String(cy));
    dot.setAttribute('r', '8');
    dot.setAttribute('fill', '#ffffff');
    svg.appendChild(dot);
  }
  window.updateFraction = updateFraction;

  function solveJiTu() {
    var heads = Number.parseInt($('jr-heads').value, 10) || 8;
    var legs = Number.parseInt($('jr-legs').value, 10) || 26;
    var box = $('jr-solution');
    var fakeLegs = heads * 2;
    var diffLegs = legs - fakeLegs;
    if (legs % 2 !== 0 || legs < heads * 2 || legs > heads * 4) {
      box.innerHTML = '输入有误：脚数应为偶数，且介于 ' + (heads * 2) + ' ~ ' + (heads * 4) + ' 之间。';
      return;
    }
    var rabbits = diffLegs / 2;
    var chickens = heads - rabbits;
    box.innerHTML = '<b>结果：兔子 ' + rabbits + ' 只，小鸡 ' + chickens + ' 只</b>'
      + '<ol style="margin:6px 0 0;padding-left:18px;font-size:12px;">'
      + '<li>假设全是鸡：' + heads + ' × 2 = <b>' + fakeLegs + '</b> 只脚</li>'
      + '<li>多出的脚数：' + legs + ' - ' + fakeLegs + ' = <b>' + diffLegs + '</b> 只脚</li>'
      + '<li>兔子只数：' + diffLegs + ' ÷ 2 = <b>' + rabbits + '</b> 只</li>'
      + '<li>小鸡只数：' + heads + ' - ' + rabbits + ' = <b>' + chickens + '</b> 只</li>'
      + '</ol>';
  }
  window.solveJiTu = solveJiTu;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // ----------------------------------------------------
  // 7. 初始化
  // ----------------------------------------------------
  document.addEventListener('DOMContentLoaded', function () {
    if (window.LocalIcons) LocalIcons.renderIcons();

    if (window.XhsBridge) {
      if (XhsBridge.isXhsEnv()) {
        document.body.classList.add('xhs-env');
      }
      if (XhsBridge.hasReward()) {
        var rewardBox = $('xhs-reward-box');
        if (rewardBox) rewardBox.classList.remove('hidden');
      }
    }

    dictation = DictationEngine.createDictationController({
      speakItem: speakItemWithFallback,
      cancelSpeech: stopAllAudio,
      onUpdate: renderDictationUI
    });

    populateGradeSelect('zt-grade', 'g1s');
    populateGradeSelect('dic-grade', 'g1s');
    populateMathTypes();

    onGradeChange();
    onDicGradeChange();
    generateMathProblems();
    updateClockFromSlider();
    updateFraction();
    solveJiTu();

    if (mistakeStore.hydrateAsync) {
      mistakeStore.hydrateAsync().then(function () {
        if (dictation) renderMistakeBox(dictation.getSnapshot());
      });
    }
  });
})();
