/* ==========================================================================
   Portfolio INF2501 - Interactive Behaviors
   Nguyễn Thị Bảo Ngọc (MSV: 2654030083 - Lớp K18B Thiết kế đồ họa)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Dark / Light Theme Toggle
  const themeBtn = document.getElementById('themeToggle');
  const root = document.documentElement;
  const savedTheme = localStorage.getItem('inf2501-theme');
  if (savedTheme) {
    root.setAttribute('data-theme', savedTheme);
  }

  const updateThemeLabel = () => {
    if (!themeBtn) return;
    const isDark = root.getAttribute('data-theme') === 'dark';
    themeBtn.innerHTML = isDark ? '☀ Sáng' : '☾ Tối';
    themeBtn.setAttribute('aria-label', isDark ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối');
  };
  updateThemeLabel();

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      localStorage.setItem('inf2501-theme', next);
      updateThemeLabel();
    });
  }

  // 2. Mobile Navigation Toggle
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');
  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      const open = navMenu.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      menuToggle.textContent = open ? '✕' : '☰';
    });
  }

  // 3. Reading Progress Bar
  const progressBar = document.getElementById('readingProgress');
  if (progressBar) {
    window.addEventListener('scroll', () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrolled = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
      progressBar.style.width = `${Math.min(100, Math.max(0, scrolled))}%`;
    }, { passive: true });
  }

  // 4. Projects Page Filter & Search
  const filterButtons = document.querySelectorAll('.filter-btn');
  const searchInput = document.getElementById('projectSearch');
  const projectCards = document.querySelectorAll('[data-project-card]');

  const applyFilter = () => {
    const activeBtn = document.querySelector('.filter-btn.active');
    const category = activeBtn ? activeBtn.getAttribute('data-filter') : 'all';
    const query = searchInput ? searchInput.value.trim().toLowerCase() : '';

    projectCards.forEach((card) => {
      const cardCat = card.getAttribute('data-category') || '';
      const cardText = card.textContent.toLowerCase();
      const matchCat = category === 'all' || cardCat.includes(category);
      const matchQuery = !query || cardText.includes(query);
      card.style.display = matchCat && matchQuery ? '' : 'none';
    });
  };

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      applyFilter();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', applyFilter);
  }

  // 5. Interactive File Naming Generator (Bài 1)
  const fnDate = document.getElementById('fnDate');
  const fnCourse = document.getElementById('fnCourse');
  const fnProject = document.getElementById('fnProject');
  const fnVersion = document.getElementById('fnVersion');
  const fnExt = document.getElementById('fnExt');
  const fnPreview = document.getElementById('fnPreview');

  const sanitizeSlug = (val) =>
    val
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/Đ/g, 'D')
      .replace(/[^a-zA-Z0-9]+/g, '_')
      .replace(/^_+|_+$/g, '');

  const updateFileName = () => {
    if (!fnPreview) return;
    const d = (fnDate?.value || '20261217').replace(/-/g, '');
    const c = sanitizeSlug(fnCourse?.value || 'INF2501').toUpperCase();
    const p = sanitizeSlug(fnProject?.value || 'PosterTrienLamK18B') || 'TenDuAn';
    const v = fnVersion?.value || 'v1.0';
    const e = fnExt?.value || '.ai';
    fnPreview.textContent = `${d}_${c}_${p}_${v}${e}`;
  };

  [fnDate, fnCourse, fnProject, fnVersion, fnExt].forEach((el) => {
    if (el) el.addEventListener('input', updateFileName);
  });
  updateFileName();

  // 6. Interactive Prompt Builder (Bài 3)
  const pbRole = document.getElementById('pbRole');
  const pbTask = document.getElementById('pbTask');
  const pbContext = document.getElementById('pbContext');
  const pbFormat = document.getElementById('pbFormat');
  const pbOutput = document.getElementById('pbOutput');

  const updatePrompt = () => {
    if (!pbOutput) return;
    const r = pbRole?.value || 'Giảng viên chuyên ngành Thiết kế đồ họa';
    const t = pbTask?.value || 'Xây dựng đề cương nghiên cứu lịch sử nghệ thuật chữ (Typography)';
    const ctx = pbContext?.value || 'Sinh viên năm nhất lớp K18B, ngành Thiết kế đồ họa, Trường ĐHSP Nghệ thuật Trung ương';
    const fmt = pbFormat?.value || 'Bảng hệ thống theo giai đoạn lịch sử, kèm 3 từ khóa học thuật và nguồn tham khảo uy tín';
    pbOutput.textContent =
      `[Vai trò]: Hãy đóng vai ${r}.\n` +
      `[Ngữ cảnh]: Đối tượng học tập là ${ctx}.\n` +
      `[Nhiệm vụ]: ${t}.\n` +
      `[Định dạng & Ràng buộc]: Trình bày dưới dạng ${fmt}; sử dụng văn phong học thuật chuẩn mực tiếng Việt, không bịa đặt trích dẫn.`;
  };

  [pbRole, pbTask, pbContext, pbFormat].forEach((el) => {
    if (el) el.addEventListener('input', updatePrompt);
  });
  updatePrompt();

  // 7. Interactive AI Ethics Self-Check (Bài 6)
  const ethicsChecks = document.querySelectorAll('.ethics-check');
  const ethicsResult = document.getElementById('ethicsResult');
  const updateEthics = () => {
    if (!ethicsResult || ethicsChecks.length === 0) return;
    const checked = Array.from(ethicsChecks).filter((c) => c.checked).length;
    const total = ethicsChecks.length;
    const pct = Math.round((checked / total) * 100);
    let status = 'Cần rà soát lại các tiêu chí liêm chính học thuật trước khi nộp bài.';
    if (pct === 100) {
      status = 'Xuất sắc! Sản phẩm đáp ứng đầy đủ 100% tiêu chí sử dụng AI có trách nhiệm.';
    } else if (pct >= 70) {
      status = 'Khá tốt. Hãy hoàn thiện nốt các tiêu chí còn lại để bảo đảm minh bạch tuyệt đối.';
    }
    ethicsResult.textContent = `Mức độ tuân thủ: ${checked}/${total} tiêu chí (${pct}%) — ${status}`;
  };
  ethicsChecks.forEach((c) => c.addEventListener('change', updateEthics));
  updateEthics();
});
