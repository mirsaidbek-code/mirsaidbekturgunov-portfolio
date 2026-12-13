(function (global) {
  'use strict';

  var STORAGE_KEY = 'mirsaidbek_portfolio_data_v1';
  var MESSAGES_KEY = 'mirsaidbek_portfolio_messages_v1';
  var VIEWS_KEY = 'mirsaidbek_portfolio_views_v1';
  var AUTH_CREDS_KEY = 'mirsaidbek_admin_creds_v1';
  var AUTH_SESSION_KEY = 'mirsaidbek_admin_session_v1';

  var TECH_SVGS = {
    'HTML5': '<svg class="w-6 h-6 shrink-0 text-light-primary dark:text-sapphire-glow" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 3L5.5 19.5L12 21.5L18.5 19.5L20 3H4Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"></path><path d="M16 7.5H8.5L8.8 11.5H15.2L14.7 16L12 16.8L9.3 16L9.1 14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
    'CSS3': '<svg class="w-6 h-6 shrink-0 text-light-primary dark:text-sapphire-glow" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 3L5.5 19.5L12 21.5L18.5 19.5L20 3H4Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"></path><path d="M8 7.5H16L15.4 11.5H9.5M15.1 11.5L14.6 16L12 16.8L9.4 16L9.2 14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
    'JavaScript': '<svg class="w-6 h-6 shrink-0 text-light-primary dark:text-sapphire-glow" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="3" stroke="currentColor" stroke-width="1.8"></rect><path d="M10 10.5V15.5C10 16.6 9.3 17.2 8.2 17.2C7.6 17.2 7.1 17 6.8 16.6M17 11.2C16.5 10.7 15.8 10.5 15 10.5C13.9 10.5 13.2 11.1 13.2 12C13.2 13.6 17.2 13.3 17.2 15.4C17.2 16.5 16.3 17.2 15 17.2C14 17.2 13.2 16.8 12.7 16.2" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"></path></svg>',
    'React': '<svg class="w-6 h-6 shrink-0 text-light-primary dark:text-sapphire-glow" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="1.8" fill="currentColor"></circle><ellipse cx="12" cy="12" rx="9" ry="3.5" stroke="currentColor" stroke-width="1.4"></ellipse><ellipse cx="12" cy="12" rx="9" ry="3.5" transform="rotate(60 12 12)" stroke="currentColor" stroke-width="1.4"></ellipse><ellipse cx="12" cy="12" rx="9" ry="3.5" transform="rotate(120 12 12)" stroke="currentColor" stroke-width="1.4"></ellipse></svg>',
    'Git': '<svg class="w-6 h-6 shrink-0 text-light-primary dark:text-sapphire-glow" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="7" cy="6" r="2.2" stroke="currentColor" stroke-width="1.6"></circle><circle cx="7" cy="18" r="2.2" stroke="currentColor" stroke-width="1.6"></circle><circle cx="17" cy="9" r="2.2" stroke="currentColor" stroke-width="1.6"></circle><path d="M7 8.2V15.8M9.2 17.5C13 17.5 17 15 17 11.2" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"></path></svg>',
    'GitHub': '<svg class="w-6 h-6 shrink-0 text-light-primary dark:text-sapphire-glow" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3C7 3 3 7 3 12C3 16 5.6 19.4 9.2 20.6C9.7 20.7 9.8 20.4 9.8 20.1V18.3C7.3 18.8 6.8 17.2 6.8 17.2C6.4 16.2 5.8 15.9 5.8 15.9C5 15.3 5.9 15.3 5.9 15.3C6.8 15.4 7.3 16.2 7.3 16.2C8.1 17.6 9.4 17.2 9.9 17C10 16.4 10.2 16 10.5 15.8C8.5 15.6 6.4 14.8 6.4 11.4C6.4 10.4 6.8 9.6 7.4 9C7.3 8.8 7 7.8 7.5 6.5C7.5 6.5 8.3 6.2 9.9 7.3C10.6 7.1 11.3 7 12 7C12.7 7 13.4 7.1 14.1 7.3C15.7 6.2 16.5 6.5 16.5 6.5C17 7.8 16.7 8.8 16.6 9C17.2 9.6 17.6 10.4 17.6 11.4C17.6 14.8 15.5 15.6 13.5 15.8C13.8 16.1 14.1 16.7 14.1 17.6V20.1C14.1 20.4 14.2 20.7 14.7 20.6C18.4 19.4 21 16 21 12C21 7 17 3 12 3Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"></path></svg>',
    'Bootstrap': '<svg class="w-6 h-6 shrink-0 text-light-primary dark:text-sapphire-glow" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3.5" y="4" width="17" height="16" rx="3.5" stroke="currentColor" stroke-width="1.8"></rect><path d="M9.5 8.5H12.8C14 8.5 14.8 9.1 14.8 10.1C14.8 11 14.1 11.6 13.1 11.8C14.3 12 15.1 12.7 15.1 13.8C15.1 14.9 14.2 15.5 12.8 15.5H9.5V8.5ZM9.5 11.8H12.6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
    'Tilda': '<svg class="w-6 h-6 shrink-0 text-light-primary dark:text-sapphire-glow" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.8"></circle><path d="M8 9.5C9.2 8.4 10.8 8.4 12 9.5C13.2 10.6 14.8 10.6 16 9.5M12 10V17" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"></path></svg>',
    'Canva': '<svg class="w-6 h-6 shrink-0 text-light-primary dark:text-sapphire-glow" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.8"></circle><path d="M15.2 15C14.4 16 13.3 16.5 12 16.5C9.5 16.5 7.5 14.5 7.5 12C7.5 9.5 9.5 7.5 12 7.5C13.4 7.5 14.6 8.1 15.4 9.1" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"></path></svg>',
    'Figma': '<svg class="w-6 h-6 shrink-0 text-light-primary dark:text-sapphire-glow" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M9.5 20.5C11.2 20.5 12.5 19.2 12.5 17.5V14.5H9.5C7.8 14.5 6.5 15.8 6.5 17.5C6.5 19.2 7.8 20.5 9.5 20.5ZM6.5 11.5C6.5 9.8 7.8 8.5 9.5 8.5H12.5V14.5H9.5C7.8 14.5 6.5 13.2 6.5 11.5ZM6.5 5.5C6.5 3.8 7.8 2.5 9.5 2.5H12.5V8.5H9.5C7.8 8.5 6.5 7.2 6.5 5.5ZM12.5 2.5H15.5C17.2 2.5 18.5 3.8 18.5 5.5C18.5 7.2 17.2 8.5 15.5 8.5H12.5V2.5ZM18.5 11.5C18.5 13.2 17.2 14.5 15.5 14.5C13.8 14.5 12.5 13.2 12.5 11.5C12.5 9.8 13.8 8.5 15.5 8.5C17.2 8.5 18.5 9.8 18.5 11.5Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"></path></svg>'
  };

  var DEFAULT_DATA = {
    profile: {
      brand: 'MIRSAIDBEK',
      fullName: 'Mirsaidbek Turgunov',
      available: true,
      portraitImage: 'images/mirsaidbek.png',
      aboutImage: '',
      hero: {
        uz: {
          role: 'WEB DEVELOPER & FRONTEND DEVELOPER',
          status: 'Loyihalar uchun ochiq',
          statusBusy: 'Hozirda band',
          intro: 'Salom, men Mirsaidbek Turgunov',
          heading: 'Mirsaidbek Turgunov',
          description: 'Zamonaviy web-saytlar, Telegram botlar va raqamli yechimlar yarataman.'
        },
        ru: {
          role: 'WEB DEVELOPER & FRONTEND DEVELOPER',
          status: 'Открыт для проектов',
          statusBusy: 'Сейчас занят',
          intro: 'Привет, я Мирсаидбек Тургунов',
          heading: 'Mirsaidbek Turgunov',
          description: 'Создаю современные веб-сайты, Telegram-боты и эффективные цифровые решения.'
        },
        en: {
          role: 'WEB DEVELOPER & FRONTEND DEVELOPER',
          status: 'Available for projects',
          statusBusy: 'Currently busy',
          intro: 'Hi, I am Mirsaidbek Turgunov',
          heading: 'Mirsaidbek Turgunov',
          description: 'I build modern websites, Telegram bots, and tailored digital solutions.'
        }
      },
      about: {
        uz: {
          p1: 'Men Mirsaidbek — zamonaviy raqamli mahsulotlar va interfeyslar yaratishga ixtisoslashgan Web va Frontend dasturchiman. Har bir loyihada toza kod, estetik aniqlik va biznes maqsadlariga xizmat qiluvchi funksionallikni birlashtiraman.',
          p2: 'Frontend ishlanmalar bilan bir qatorda, korporativ hujjatlar, tahliliy jadvallar, taqdimotlar, Telegram botlar hamda kompyuter va raqamli xizmatlar orqali mijozlarning kundalik va biznes jarayonlarini soddalashtiraman.'
        },
        ru: {
          p1: 'Я Мирсаидбек — Web и Frontend-разработчик, специализирующийся на создании современных цифровых продуктов и интерфейсов. В каждом проекте объединяю чистый код, эстетическую точность и функциональность для бизнеса.',
          p2: 'Помимо фронтенд-разработки, помогаю клиентам с деловыми документами, аналитическими таблицами, презентациями, Telegram-ботами и компьютерными цифровыми услугами.'
        },
        en: {
          p1: 'I am Mirsaidbek — a Web and Frontend Developer focused on crafting modern digital products and interfaces. In every project, I combine clean code, visual precision, and business-driven functionality.',
          p2: 'Alongside frontend development, I help clients streamline daily and business workflows through structured documents, analytical spreadsheets, presentations, Telegram bots, and digital services.'
        }
      }
    },
    projects: [
      {
        id: 'proj-1',
        title: 'NEXORA SaaS',
        desc: {
          uz: 'Loyihalar, daromad va jamoa ishini bitta panelda boshqaruvchi SaaS platforma: login, Kanban, Admin panel va animatsiyalar bilan.',
          ru: 'SaaS-платформа для управления проектами, доходами и командой в одной панели: авторизация, Kanban, админ-панель и анимации.',
          en: 'All-in-one SaaS platform for managing projects, revenue, and teams with authentication, Kanban board, admin panel, and smooth animations.'
        },
        tags: ['HTML5', 'Tailwind CSS', 'JavaScript'],
        liveUrl: 'https://nexora-sandy-pi-44.vercel.app',
        githubUrl: '',
        icon: 'deployed_code',
        gradient: 'linear-gradient(135deg,#0b1d4d,#2563EB)',
        image: '',
        visible: true
      },
      {
        id: 'proj-2',
        title: 'EDUFLOW Learning',
        desc: {
          uz: 'Kurslar, darslar va o‘quv jarayonini kuzatish uchun zamonaviy onlayn ta’lim platformasi.',
          ru: 'Современная платформа онлайн-обучения для управления курсами, уроками и отслеживания прогресса студентов.',
          en: 'Modern online learning platform for managing courses, lessons, and tracking student progress seamlessly.'
        },
        tags: ['HTML5', 'Tailwind CSS', 'UI/UX'],
        liveUrl: 'https://stitchnexorasaasmanagementplatform.vercel.app',
        githubUrl: '',
        icon: 'school',
        gradient: 'linear-gradient(135deg,#053b3a,#10b981)',
        image: '',
        visible: true
      },
      {
        id: 'proj-3',
        title: 'CONNECT Social',
        desc: {
          uz: 'Lenta, postlar va muloqot imkoniyatlariga ega premium ijtimoiy tarmoq interfeysi.',
          ru: 'Премиальный интерфейс социальной сети с лентой новостей, публикациями и инструментами общения.',
          en: 'Premium social network interface featuring an interactive feed, posts, and real-time community interactions.'
        },
        tags: ['HTML5', 'Tailwind CSS', 'Social UI'],
        liveUrl: 'https://stitchconnectpremiumsocialplatform.vercel.app',
        githubUrl: '',
        icon: 'forum',
        gradient: 'linear-gradient(135deg,#2a1065,#8b5cf6)',
        image: '',
        visible: true
      }
    ],
    technologies: [
      { id: 'tech-1', name: 'HTML5', icon: 'code' },
      { id: 'tech-2', name: 'CSS3', icon: 'palette' },
      { id: 'tech-3', name: 'JavaScript', icon: 'javascript' },
      { id: 'tech-4', name: 'React', icon: 'hub' },
      { id: 'tech-5', name: 'Git', icon: 'commit' },
      { id: 'tech-6', name: 'GitHub', icon: 'terminal' },
      { id: 'tech-7', name: 'Bootstrap', icon: 'widgets' },
      { id: 'tech-8', name: 'Tilda', icon: 'web' },
      { id: 'tech-9', name: 'Canva', icon: 'brush' },
      { id: 'tech-10', name: 'Figma', icon: 'design_services' }
    ],
    services: [
      {
        id: 'srv-1',
        badge: 'WEB',
        icon: 'language',
        title: {
          uz: 'Web-saytlar yaratish',
          ru: 'Разработка веб-сайтов',
          en: 'Website Development'
        },
        desc: {
          uz: 'Zamonaviy dizayn, tezkor ishlash va barcha qurilmalarga moslashuvchan landing, korporativ hamda web-ilovalarni ishlab chiqish.',
          ru: 'Создание быстрых, адаптивных лендингов, корпоративных сайтов и веб-приложений с современным UI/UX.',
          en: 'Modern, responsive, high-speed landing pages, corporate websites, and frontend web applications.'
        }
      },
      {
        id: 'srv-2',
        badge: 'WORD',
        icon: 'description',
        title: {
          uz: 'Word hujjatlar va hisobotlar',
          ru: 'Документы и отчёты Word',
          en: 'Word Documents & Reports'
        },
        desc: {
          uz: 'Rasmiy xatlar, shartnomalar, tahliliy hisobotlar va yuqori standartdagi formatlangan Word hujjatlarini tayyorlash.',
          ru: 'Подготовка официальных писем, договоров, аналитических отчётов и идеально отформатированных документов Word.',
          en: 'Official letters, contracts, analytical reports, and cleanly formatted Word documentation.'
        }
      },
      {
        id: 'srv-3',
        badge: 'EXCEL',
        icon: 'table_chart',
        title: {
          uz: 'Excel jadvallar va hisobotlar',
          ru: 'Таблицы и отчёты Excel',
          en: 'Excel Tables & Reports'
        },
        desc: {
          uz: 'Murakkab formulalar, moliyaviy modellar, avtomatlashtirilgan hisobot jadvallari va tahliliy dashboardlar yaratish.',
          ru: 'Сложные формулы, финансовые модели, автоматизированные таблицы и аналитические дашборды в Excel.',
          en: 'Formula-driven Excel workbooks, financial models, automated reporting sheets, and dashboards.'
        }
      },
      {
        id: 'srv-4',
        badge: 'DECKS',
        icon: 'co_present',
        title: {
          uz: 'Professional taqdimotlar',
          ru: 'Профессиональные презентации',
          en: 'Professional Presentations'
        },
        desc: {
          uz: 'Biznes, startap va himoya loyihalari uchun vizual jihatdan ta’sirchan, zamonaviy slayd-taqdimotlar ishlab chiqish.',
          ru: 'Разработка выразительных и структурированных слайд-презентаций для бизнеса, стартапов и выступлений.',
          en: 'Visually compelling slide decks for startups, business pitches, and executive showcases.'
        }
      },
      {
        id: 'srv-5',
        badge: 'BOTS',
        icon: 'smart_toy',
        title: {
          uz: 'Telegram botlar yaratish',
          ru: 'Разработка Telegram-ботов',
          en: 'Telegram Bot Development'
        },
        desc: {
          uz: 'Savdo, buyurtma qabul qilish, ma’lumot almashish va biznes jarayonlarini avtomatlashtiruvchi aqlli Telegram botlar.',
          ru: 'Умные боты для продаж, приёма заявок, уведомлений и автоматизации рабочих процессов в Telegram.',
          en: 'Custom Telegram bots for e-commerce, booking automation, notifications, and business workflows.'
        }
      },
      {
        id: 'srv-6',
        badge: 'DIGITAL',
        icon: 'desktop_windows',
        title: {
          uz: 'Kompyuter va raqamli xizmatlar',
          ru: 'Компьютерные и цифровые услуги',
          en: 'Computer & Digital Services'
        },
        desc: {
          uz: 'Dasturiy ta’minotni sozlash, tizimlarni optimallashtirish, texnik maslahatlar va individual raqamli yechimlar.',
          ru: 'Настройка ПО, оптимизация систем, технические консультации и индивидуальные цифровые решения.',
          en: 'Software setup, system optimization, technical consulting, and tailored digital solutions.'
        }
      }
    ],
    contacts: {
      telegram: { label: '@m1saidbek', url: 'https://t.me/m1saidbek' },
      instagram: { label: '@mirsaidbek.x', url: 'https://instagram.com/mirsaidbek.x' },
      email: { label: 'turgunovmirsaidbek010@gmail.com', url: 'mailto:turgunovmirsaidbek010@gmail.com' },
      whatsapp: { label: '+998 97 674 11 14', url: 'https://wa.me/998976741114' },
      phone: { label: '+998 97 674 11 14', url: 'tel:+998976741114' },
      github: { label: '@mirsaidbek-code', url: 'https://github.com/mirsaidbek-code' }
    },
    footer: {
      edition: 'Royal Sapphire Edition',
      year: '2026'
    }
  };

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function hashString(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return 'fnv_' + (h >>> 0).toString(16);
  }

  function getData() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return deepClone(DEFAULT_DATA);
      var parsed = JSON.parse(raw);
      return {
        profile: Object.assign(deepClone(DEFAULT_DATA.profile), parsed.profile || {}),
        projects: Array.isArray(parsed.projects) ? parsed.projects : deepClone(DEFAULT_DATA.projects),
        technologies: Array.isArray(parsed.technologies) ? parsed.technologies : deepClone(DEFAULT_DATA.technologies),
        services: Array.isArray(parsed.services) ? parsed.services : deepClone(DEFAULT_DATA.services),
        contacts: Object.assign(deepClone(DEFAULT_DATA.contacts), parsed.contacts || {}),
        footer: Object.assign(deepClone(DEFAULT_DATA.footer), parsed.footer || {})
      };
    } catch (e) {
      return deepClone(DEFAULT_DATA);
    }
  }

  function saveData(data) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      return true;
    } catch (e) {
      return false;
    }
  }

  function resetData() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {}
    return deepClone(DEFAULT_DATA);
  }

  function getMessages() {
    try {
      var raw = localStorage.getItem(MESSAGES_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  function saveMessages(list) {
    try {
      localStorage.setItem(MESSAGES_KEY, JSON.stringify(list));
      return true;
    } catch (e) {
      return false;
    }
  }

  function addMessage(msg) {
    var list = getMessages();
    var entry = {
      id: 'msg-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
      name: String(msg.name || '').trim(),
      contact: String(msg.contact || '').trim(),
      subject: String(msg.subject || '').trim(),
      text: String(msg.text || '').trim(),
      createdAt: new Date().toISOString(),
      read: false
    };
    list.unshift(entry);
    saveMessages(list);
    return entry;
  }

  function markMessageRead(id, isRead) {
    var list = getMessages();
    list.forEach(function (m) {
      if (m.id === id) m.read = !!isRead;
    });
    saveMessages(list);
    return list;
  }

  function deleteMessage(id) {
    var list = getMessages().filter(function (m) { return m.id !== id; });
    saveMessages(list);
    return list;
  }

  function getViews() {
    try {
      var v = parseInt(localStorage.getItem(VIEWS_KEY) || '0', 10);
      return isNaN(v) ? 0 : v;
    } catch (e) {
      return 0;
    }
  }

  function incrementViews() {
    var next = getViews() + 1;
    try {
      localStorage.setItem(VIEWS_KEY, String(next));
    } catch (e) {}
    return next;
  }

  function getCreds() {
    try {
      var raw = localStorage.getItem(AUTH_CREDS_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return {
      username: 'admin',
      passHash: hashString('admin123')
    };
  }

  function verifyLogin(username, password) {
    var creds = getCreds();
    return String(username || '').trim().toLowerCase() === creds.username.toLowerCase() &&
      hashString(String(password || '')) === creds.passHash;
  }

  function updateCredentials(username, newPassword) {
    var creds = {
      username: String(username || 'admin').trim() || 'admin',
      passHash: hashString(String(newPassword || 'admin123'))
    };
    try {
      localStorage.setItem(AUTH_CREDS_KEY, JSON.stringify(creds));
      return true;
    } catch (e) {
      return false;
    }
  }

  function isLoggedIn() {
    try {
      return sessionStorage.getItem(AUTH_SESSION_KEY) === '1';
    } catch (e) {
      return false;
    }
  }

  function setLoggedIn(state) {
    try {
      if (state) sessionStorage.setItem(AUTH_SESSION_KEY, '1');
      else sessionStorage.removeItem(AUTH_SESSION_KEY);
    } catch (e) {}
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeUrl(url) {
    var s = String(url || '').trim();
    if (!s) return '#';
    if (/^(https?:\/\/|mailto:|tel:|#|\/|images\/)/i.test(s)) return s;
    return 'https://' + s;
  }

  global.PortfolioStore = {
    DEFAULT_DATA: DEFAULT_DATA,
    TECH_SVGS: TECH_SVGS,
    getData: getData,
    saveData: saveData,
    resetData: resetData,
    getMessages: getMessages,
    addMessage: addMessage,
    markMessageRead: markMessageRead,
    deleteMessage: deleteMessage,
    getViews: getViews,
    incrementViews: incrementViews,
    getCreds: getCreds,
    verifyLogin: verifyLogin,
    updateCredentials: updateCredentials,
    isLoggedIn: isLoggedIn,
    setLoggedIn: setLoggedIn,
    escapeHtml: escapeHtml,
    safeUrl: safeUrl
  };
})(window);
