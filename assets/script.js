const I18N = {
    uk: {
        nav_home: "Головна",
        nav_about: "Про нас",
        nav_services: "Меню",
        nav_gallery: "Галерея",
        nav_contacts: "Контакти",
        hero_title: "Кафе \"Ночка\"",
        hero_subtitle: "Цілодобовий заклад. Працюємо без вихідних.",
        hero_cta: "Переглянути меню",
        hours_banner: "Графік роботи: Цілодобово, 24/7",
        footer_address: "проспект Миру, 93, Конотоп",
        about_heading: "Про заклад",
        about_p1: "Кафе \"Ночка\" приймає відвідувачів цілодобово без вихідних. Заклад орієнтований на надання послуг громадського харчування в будь-який час доби.",
        about_p2: "Телефон для довідок та замовлень: +380 67 540 8909.",
        services_heading: "Послуги та асортимент",
        services_lead: "Цілодобове обслуговування відвідувачів:",
        menu_item_1_title: "Гарячі напої та чай",
        menu_item_1_desc: "Доступно цілодобово",
        menu_item_2_title: "Основні страви",
        menu_item_2_desc: "Приготування у денний та нічний час",
        menu_item_3_title: "Закуски та десерти",
        menu_item_3_desc: "Великий вибір позицій",
        gallery_heading: "Фотогалерея",
        contacts_heading: "Контакти",
        label_address: "Адреса:",
        label_phone: "Телефон:",
        label_hours: "Години роботи:",
        hours_val: "Цілодобово, без вихідних",
        map_link: "Відкрити у Google Maps"
    },
    ru: {
        nav_home: "Главная",
        nav_about: "О нас",
        nav_services: "Меню",
        nav_gallery: "Галерея",
        nav_contacts: "Контакты",
        hero_title: "Кафе \"Ночка\"",
        hero_subtitle: "Круглосуточное заведение. Работаем без выходных.",
        hero_cta: "Посмотреть меню",
        hours_banner: "График работы: Круглосуточно, 24/7",
        footer_address: "проспект Мира, 93, Конотоп",
        about_heading: "О заведении",
        about_p1: "Кафе \"Ночка\" принимает посетителей круглосуточно без выходных. Заведение ориентировано на предоставление услуг общественного питания в любое время суток.",
        about_p2: "Телефон для справок и заказов: +380 67 540 8909.",
        services_heading: "Услуги и ассортимент",
        services_lead: "Круглосуточное обслуживание посетителей:",
        menu_item_1_title: "Горячие напитки и чай",
        menu_item_1_desc: "Доступно круглосуточно",
        menu_item_2_title: "Основные блюда",
        menu_item_2_desc: "Приготовление в дневное и ночное время",
        menu_item_3_title: "Закуски и десерты",
        menu_item_3_desc: "Большой выбор позиций",
        gallery_heading: "Фотогалерея",
        contacts_heading: "Контакты",
        label_address: "Адрес:",
        label_phone: "Телефон:",
        label_hours: "Часы работы:",
        hours_val: "Круглосуточно, без выходных",
        map_link: "Открыть в Google Maps"
    },
    en: {
        nav_home: "Home",
        nav_about: "About",
        nav_services: "Menu",
        nav_gallery: "Gallery",
        nav_contacts: "Contacts",
        hero_title: "Кафе \"Ночка\"",
        hero_subtitle: "Round-the-clock venue. Open daily without days off.",
        hero_cta: "View Menu",
        hours_banner: "Working hours: 24/7",
        footer_address: "93 Mira Avenue, Konotop",
        about_heading: "About the venue",
        about_p1: "Кафе \"Ночка\" welcomes visitors around the clock, 7 days a week. The venue provides catering services at any time of day or night.",
        about_p2: "Phone for inquiries and orders: +380 67 540 8909.",
        services_heading: "Services & Assortment",
        services_lead: "Round-the-clock customer service:",
        menu_item_1_title: "Hot drinks and tea",
        menu_item_1_desc: "Available 24/7",
        menu_item_2_title: "Main dishes",
        menu_item_2_desc: "Prepared day and night",
        menu_item_3_title: "Snacks and desserts",
        menu_item_3_desc: "Wide selection available",
        gallery_heading: "Photo Gallery",
        contacts_heading: "Contacts",
        label_address: "Address:",
        label_phone: "Phone:",
        label_hours: "Working Hours:",
        hours_val: "24/7, without days off",
        map_link: "Open in Google Maps"
    }
};

function setLang(lang) {
    if (!I18N[lang]) return;
    document.documentElement.setAttribute('lang', lang);
    localStorage.setItem('preferred_lang', lang);

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (I18N[lang][key]) {
            el.textContent = I18N[lang][key];
        }
    });

    document.querySelectorAll('.lang-switch button').forEach(btn => {
        if (btn.getAttribute('data-lang') === lang) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
}

document.addEventListener('DOMContentLoaded', () => {
    const savedLang = localStorage.getItem('preferred_lang') || 'uk';
    setLang(savedLang);

    document.querySelectorAll('.lang-switch button').forEach(btn => {
        btn.addEventListener('click', () => {
            setLang(btn.getAttribute('data-lang'));
        });
    });

    const toggleBtn = document.querySelector('.mobile-menu-toggle');
    const nav = document.querySelector('.site-nav');
    if (toggleBtn && nav) {
        toggleBtn.addEventListener('click', () => {
            nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
        });
    }
});
