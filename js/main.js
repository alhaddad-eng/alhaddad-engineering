/* ==========================================================================
   مكتب الحداد للهندسة والإعمار — Interactive Script
   Vanilla ES6+ JavaScript | RTL-first Interactions & Lightbox
   ========================================================================== */

(function () {
  'use strict';

  const WHATSAPP_NUMBER = '967733859994';
  const DEFAULT_WA_MESSAGE =
    'مرحباً مهندس عبدالسلام، أرغب بالاستفسار عن خدمات مكتب الحداد للهندسة والإعمار';

  /**
   * بيانات نماذج المشاريع الستة الافتراضية
   * يمكن استبدال الصور في مجلد assets/images/ وتحديث النصوص هنا بكل سهولة.
   */
  const PROJECTS = [
    {
      id: 'villa-3d',
      title: 'فيلا سكنية فاخرة بطراز يمني معاصر',
      categoryLabel: 'مشاريع معمارية ومناظير 3D',
      categoryKey: 'architecture',
      image: 'assets/images/project-1-villa.jpg',
      alt: 'منظور ثلاثي الأبعاد لفيلا سكنية فاخرة بطراز يمني معاصر من الحجر الأصيل والبازلت',
      status: 'نموذج افتراضي',
      scope: 'تخطيط معماري + منظور خارجي 3D',
      area: '480 م² (مسطح بناء)',
      deliverables: 'مخططات تنفيذية ومناظير نهارية وليلية',
      description:
        'تصميم فيلا سكنية يجمع بين أصالة الحجر اليمني المنحوت وفخامة الحجر البازلتي الداكن مع مشربيات نحاسية حديثة. يوضح المنظور ثلاثي الأبعاد جميع تفاصيل الواجهات والمداخل والمسطحات الخارجية وكأنها منفذة ومشطبة بالكامل، مما يتيح للمالك مراجعة أي تعديل قبل بدء التنفيذ.'
    },
    {
      id: 'commercial-complex',
      title: 'مبنى تجاري وإداري متعدد الطوابق',
      categoryLabel: 'مشاريع معمارية ومناظير 3D',
      categoryKey: 'architecture',
      image: 'assets/images/project-2-commercial.jpg',
      alt: 'منظور مسائي لمبنى تجاري وإداري حديث بواجهات زجاجية وكاسرات شمسية داكنة',
      status: 'نموذج افتراضي',
      scope: 'تصميم معماري وإنشائي متكامل',
      area: '2,400 م² (5 طوابق)',
      deliverables: 'مخططات معمارية + إنشائية + كهرباء وسباكة',
      description:
        'تخطيط متكامل لمبنى تجاري وإداري حديث يراعي كفاءة استغلال المساحات، والإضاءة الطبيعية عبر واجهات زجاجية مؤطرة بكاسرات شمسية من الألمنيوم الفحمي، مع أروقة سفلية رحبة لخدمة المحلات التجارية وحركة المشاة.'
    },
    {
      id: 'interior-majlis',
      title: 'مجلس استقبال عصري وأعمال جبس فاخرة',
      categoryLabel: 'تصميم داخلي وديكور',
      categoryKey: 'interior',
      image: 'assets/images/project-3-majlis.jpg',
      alt: 'تصميم داخلي لمجلس استقبال عربي فاخر بأعمال جبس هندسية وإضاءة مخفية ذهبية',
      status: 'نموذج افتراضي',
      scope: 'تصميم داخلي + ديكور جبس وإنارة',
      area: '72 م²',
      deliverables: 'مخططات أسقف جبسية وتوزيع إضاءة وفرش',
      description:
        'إخراج داخلي متكامل لمجلس استقبال فاخر يوازن بين الدفء والفخامة، ويضم سقفاً جبسياً هندسياً بإضاءة مخفية دافئة، وتكسيات جدارية من خشب الجوز مع فواصل معدنية بلون الذهب الهندسي وأرضيات رخامية بتطعيمات نحاسية.'
    },
    {
      id: 'engineering-blueprints',
      title: 'حزمة مخططات تنفيذية متكاملة (معماري / إنشائي / كهروميكانيك)',
      categoryLabel: 'مخططات وتقسيم أراضي',
      categoryKey: 'planning',
      image: 'assets/images/project-4-blueprints.jpg',
      alt: 'مخططات هندسية معمارية وإنشائية وكهربائية وصحية مفرودة على طاولة رسم داكنة',
      status: 'نموذج افتراضي',
      scope: 'إعداد وتدقيق المخططات الهندسية',
      area: 'مبنى سكني وتجاري',
      deliverables: 'ملف مخططات جاهز للتنفيذ والإشراف',
      description:
        'إعداد حزمة مخططات هندسية دقيقة تشمل المخططات المعمارية والإنشائية ومخططات الكهرباء والسباكة والصرف الصحي وفق أحدث المعايير الهندسية، مع جاهزية كاملة للمطابقة الميدانية والإشراف على التنفيذ.'
    },
    {
      id: 'courtyard-lighting',
      title: 'إضاءة معمارية وتكامل داخلي وخارجي لفيلا حديثة',
      categoryLabel: 'تصميم داخلي وديكور',
      categoryKey: 'interior',
      image: 'assets/images/project-5-courtyard.jpg',
      alt: 'منظور ليلي يظهر الإضاءة المعمارية المخفية وتكامل الفراغات الداخلية مع الفناء الخارجي',
      status: 'نموذج افتراضي',
      scope: 'تصميم إنارة معمارية وكهرباء + تشطيبات',
      area: '380 م²',
      deliverables: 'مخطط إنارة مخفية وواجهات زجاجية وتوزيع كهرباء',
      description:
        'تصور معماري مسائي يبرز تناغم الفراغات الداخلية الدافئة مع الفناء الخارجي والمسطح المائي، مع تصميم مدروس لشبكات الإنارة المخفية والموجهة ضمن المخططات الكهربائية الحديثة لإبراز ملمس الحجر الطبيعي والخطوط المعمارية.'
    },
    {
      id: 'valley-masterplan',
      title: 'مخطط تقسيم أراضٍ ووادٍ زراعي وتنظيم حدود',
      categoryLabel: 'مخططات وتقسيم أراضي',
      categoryKey: 'planning',
      image: 'assets/images/project-6-masterplan.jpg',
      alt: 'مخطط مساحي جوي لتقسيم الأراضي والمدرجات الزراعية وتنظيم الطرق ومسارات المياه',
      status: 'نموذج افتراضي',
      scope: 'مساحة وتقسيم أراضٍ + استشارات فرز',
      area: 'مخطط شامل لمدرجات وأودية',
      deliverables: 'خرائط فرز وتحديد حدود ومسارات طرق',
      description:
        'نموذج لمخطط تنظيمي وتقسيم هندسي للأراضي والمدرجات والأودية الزراعية يراعي طبيعة التضاريس ومسارات السيول والطرق المشتركة، مما يوفر مرجعاً عادلاً وموثقاً للفرز وحل النزاعات الحدودية القائمة حول الملكيات.'
    }
  ];

  // Helper: build WhatsApp link
  function buildWhatsAppUrl(message) {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  }

  // DOM References
  const header = document.getElementById('site-header');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const mobileNavLinks = Array.from(document.querySelectorAll('.mobile-nav-link'));
  const menuToggle = document.getElementById('menu-toggle');
  const drawerClose = document.getElementById('drawer-close');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileBackdrop = document.getElementById('mobile-nav-backdrop');
  const floatingWa = document.getElementById('floating-wa');
  const copyPhoneBtn = document.getElementById('copy-phone-btn');
  const toastEl = document.getElementById('toast');

  // Filter & Gallery References
  const filterBtns = Array.from(document.querySelectorAll('.filter-btn'));
  const projectCards = Array.from(document.querySelectorAll('.project-card'));

  // Lightbox References
  const lightbox = document.getElementById('project-lightbox');
  const lbImage = document.getElementById('lightbox-image');
  const lbCategory = document.getElementById('lightbox-category');
  const lbTitle = document.getElementById('lightbox-title');
  const lbDesc = document.getElementById('lightbox-desc');
  const lbScope = document.getElementById('lightbox-scope');
  const lbArea = document.getElementById('lightbox-area');
  const lbDeliverables = document.getElementById('lightbox-deliverables');
  const lbStatus = document.getElementById('lightbox-status');
  const lbCounter = document.getElementById('lightbox-counter');
  const lbWhatsapp = document.getElementById('lightbox-whatsapp');
  const lbClose = document.getElementById('lightbox-close');
  const lbPrev = document.getElementById('lightbox-prev');
  const lbNext = document.getElementById('lightbox-next');

  let activeFilter = 'all';
  let currentProjectIndex = 0;
  let lastFocusedElement = null;
  let toastTimer = null;

  /* ------------------------------------------------------------------------
     Toast Notification
     ------------------------------------------------------------------------ */
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('show');
    }, 2600);
  }

  /* ------------------------------------------------------------------------
     Navbar Scroll State & Floating WhatsApp Button
     ------------------------------------------------------------------------ */
  const footerEl = document.querySelector('.site-footer');
  const contactEl = document.getElementById('contact');

  function handleScroll() {
    const scrollY = window.scrollY || window.pageYOffset;
    if (header) {
      header.classList.toggle('scrolled', scrollY > 40);
    }
    if (floatingWa) {
      const pastHero = scrollY > 360;
      let nearFooter = false;
      if (footerEl) {
        const footerRect = footerEl.getBoundingClientRect();
        nearFooter = footerRect.top < window.innerHeight + 20;
      }
      if (!nearFooter && contactEl) {
        const contactRect = contactEl.getBoundingClientRect();
        nearFooter = contactRect.top < window.innerHeight * 0.55;
      }
      floatingWa.classList.toggle('visible', pastHero && !nearFooter);
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  /* ------------------------------------------------------------------------
     Active Section Scroll Spy
     ------------------------------------------------------------------------ */
  const sections = ['home', 'services', 'portfolio', 'contact']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
            });
            mobileNavLinks.forEach((link) => {
              link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-42% 0px -48% 0px', threshold: 0 }
    );

    sections.forEach((section) => spyObserver.observe(section));
  }

  /* ------------------------------------------------------------------------
     Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  function openDrawer() {
    if (!mobileDrawer || !mobileBackdrop || !menuToggle) return;
    mobileDrawer.classList.add('open');
    mobileBackdrop.classList.add('open');
    menuToggle.setAttribute('aria-expanded', 'true');
    document.body.classList.add('no-scroll');
  }

  function closeDrawer() {
    if (!mobileDrawer || !mobileBackdrop || !menuToggle) return;
    mobileDrawer.classList.remove('open');
    mobileBackdrop.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('no-scroll');
  }

  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      if (expanded) closeDrawer();
      else openDrawer();
    });
  }

  if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
  if (mobileBackdrop) mobileBackdrop.addEventListener('click', closeDrawer);
  mobileNavLinks.forEach((link) => link.addEventListener('click', closeDrawer));

  /* ------------------------------------------------------------------------
     Portfolio Category Filtering
     ------------------------------------------------------------------------ */
  function getVisibleProjectIds() {
    return PROJECTS.filter((project) => activeFilter === 'all' || project.categoryKey === activeFilter).map(
      (project) => project.id
    );
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter || 'all';
      filterBtns.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-pressed', String(isActive));
      });

      projectCards.forEach((card) => {
        const cardCat = card.dataset.category;
        const shouldShow = activeFilter === 'all' || cardCat === activeFilter;
        card.classList.toggle('hidden', !shouldShow);
      });
    });
  });

  /* ------------------------------------------------------------------------
     Interactive Lightbox Modal
     ------------------------------------------------------------------------ */
  function renderLightbox(projectId) {
    const visibleIds = getVisibleProjectIds();
    const visibleIdx = visibleIds.indexOf(projectId);
    const project = PROJECTS.find((item) => item.id === projectId);
    if (!project || !lightbox) return;

    currentProjectIndex = visibleIdx >= 0 ? visibleIdx : 0;

    // Reset zoom on image switch
    lbImage.classList.remove('zoomed');
    lbImage.src = project.image;
    lbImage.alt = project.alt;

    lbCategory.textContent = project.categoryLabel;
    lbTitle.textContent = project.title;
    lbDesc.textContent = project.description;
    lbScope.textContent = project.scope;
    lbArea.textContent = project.area;
    lbDeliverables.textContent = project.deliverables;
    lbStatus.textContent = project.status;
    lbCounter.textContent = `${currentProjectIndex + 1} / ${visibleIds.length}`;

    const customMessage = `${DEFAULT_WA_MESSAGE} (خصوص مشروع مشابه لـ: ${project.title})`;
    lbWhatsapp.href = buildWhatsAppUrl(customMessage);
  }

  function openLightbox(projectId) {
    if (!lightbox) return;
    lastFocusedElement = document.activeElement;
    renderLightbox(projectId);
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    if (lbClose) lbClose.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    lbImage.classList.remove('zoomed');
    document.body.classList.remove('no-scroll');
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  }

  function stepLightbox(direction) {
    const visibleIds = getVisibleProjectIds();
    if (!visibleIds.length) return;
    const nextIdx = (currentProjectIndex + direction + visibleIds.length) % visibleIds.length;
    renderLightbox(visibleIds[nextIdx]);
  }

  projectCards.forEach((card) => {
    const projectId = card.dataset.projectId;
    card.addEventListener('click', () => openLightbox(projectId));
    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openLightbox(projectId);
      }
    });
  });

  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lbPrev) lbPrev.addEventListener('click', () => stepLightbox(-1));
  if (lbNext) lbNext.addEventListener('click', () => stepLightbox(1));

  if (lbImage) {
    lbImage.addEventListener('click', () => {
      lbImage.classList.toggle('zoomed');
    });
  }

  if (lightbox) {
    lightbox.addEventListener('click', (event) => {
      if (event.target === lightbox) closeLightbox();
    });
  }

  // Keyboard Accessibility
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (lightbox && lightbox.classList.contains('open')) {
        closeLightbox();
      } else if (mobileDrawer && mobileDrawer.classList.contains('open')) {
        closeDrawer();
      }
    } else if (lightbox && lightbox.classList.contains('open')) {
      // RTL intuitive arrows: Right goes previous, Left goes next
      if (event.key === 'ArrowRight') stepLightbox(-1);
      if (event.key === 'ArrowLeft') stepLightbox(1);
    }
  });

  /* ------------------------------------------------------------------------
     Copy Phone Number Button
     ------------------------------------------------------------------------ */
  if (copyPhoneBtn) {
    copyPhoneBtn.addEventListener('click', async () => {
      const phone = '+967733859994';
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(phone);
        } else {
          const temp = document.createElement('textarea');
          temp.value = phone;
          temp.style.position = 'fixed';
          temp.style.opacity = '0';
          document.body.appendChild(temp);
          temp.select();
          document.execCommand('copy');
          document.body.removeChild(temp);
        }
        showToast('تم نسخ رقم الهاتف بنجاح');
      } catch {
        showToast('رقم الهاتف: ‎+967 733 859 994');
      }
    });
  }

  /* ------------------------------------------------------------------------
     Scroll Reveal Animations
     ------------------------------------------------------------------------ */
  const revealItems = Array.from(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window && revealItems.length) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealItems.forEach((el) => revealObserver.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  }

  // Dynamic Copyright Year
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
