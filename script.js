const translations = {
  sr: {
    nav_home: 'Početna',
    nav_menu: 'Meni',
    nav_rituals: 'Rituali',
    nav_about: 'O nama',
    nav_contact: 'Kontakt',
    hero_address: '9. Brigade 25g · Niš',
    hero_slogan: 'Spoj tradicije i savremenih ukusa.',
    hero_hours: 'Pon – Ned: 12:00 – 23:00',
    hero_caption: 'Svežina pulta, toplina večeri.',
    cta_menu: 'Pogledaj meni',
    cta_reserve: 'Rezerviši sto',
    menu_tag: 'Izdvojeno iz menija',
    menu_title: 'Potpis kuće',
    menu_cta: 'Ceo meni →',
    dish_1_code: '01 / Sushi',
    dish_1_title: 'Losos, Tuna & Mango',
    dish_1_desc: 'Sveže sečeni fileti, zreli mango i kremasti završetak.',
    dish_2_code: '02 / Ramen',
    dish_2_title: 'Sporo Kuvani Ramen',
    dish_2_desc: 'Dubok bujon, elastični rezanci i marinirano jaje.',
    dish_3_code: '03 / Bistro',
    dish_3_title: 'Bistro Burger',
    dish_3_desc: 'Sočna junetina, karamelizovani luk i blaga glazura.',
    dish_4_code: '04 / Biljno',
    dish_4_title: 'Vege Rolnice',
    dish_4_desc: 'Avokado, krastavac i susam za lagan i čist izbor.',
    rituals_tag: 'Kulinarski rituali',
    rituals_title: 'Uparivanja i večernji tempo',
    rituals_cta: 'Svi rituali →',
    ritual_1_title: 'Zlatni sat',
    ritual_1_desc: 'Hlađeni čajevi i prvi zalogaji lososa pre glavnog obroka.',
    ritual_2_title: 'Umami kontrast',
    ritual_2_desc: 'Dimljena soja, čili ulje i hrskavi susam za buđenje nepca.',
    ritual_3_title: 'Deljenje za stolom',
    ritual_3_desc: 'Tanje plate, topli bujoni i opušteni razgovori do kasnih sati.',
    reels_title: 'Tanaka Bistro u pokretu',
    reels_cta: 'Instagram profil',
    reel_1_desc: 'Rolanje na licu mesta i završni rez pre posluženja.',
    reel_2_desc: 'Para iz činije i slojevi začina koji otvaraju večeru.',
    reel_3_desc: 'Brzi pogled na bistro klasike iz naše kuhinje.',
    about_tag: 'O nama',
    about_title: 'Preciznost japanskog pulta, toplina niškog bistroa',
    about_desc: 'U Tanaka Bistrou svako veče spajamo pažljivo balansirane rolnice, bogate bujone i kraft burgere u opuštenom ambijentu.',
    about_link: 'Više o priči →',
    contact_tag: 'Kontakt',
    contact_hours: 'Pon – Ned: 12:00 – 23:00',
    contact_cta: 'Detalji i lokacija',
    footer_demo: 'Demo prikaz – prikazana je samo početna stranica.',
    toast_msg: 'Demo prikaz – stranica je u izradi'
  },
  en: {
    nav_home: 'Home',
    nav_menu: 'Menu',
    nav_rituals: 'Rituals',
    nav_about: 'About',
    nav_contact: 'Contact',
    hero_address: '9. Brigade 25g · Niš',
    hero_slogan: 'Where tradition meets modern flavor.',
    hero_hours: 'Mon – Sun: 12:00 – 23:00',
    hero_caption: 'Counter freshness, evening warmth.',
    cta_menu: 'View menu',
    cta_reserve: 'Book a table',
    menu_tag: 'Featured Menu',
    menu_title: 'House Signatures',
    menu_cta: 'Full menu →',
    dish_1_code: '01 / Sushi',
    dish_1_title: 'Salmon, Tuna & Mango',
    dish_1_desc: 'Freshly cut fillets, ripe mango, and a creamy finish.',
    dish_2_code: '02 / Ramen',
    dish_2_title: 'Slow-Simmered Ramen',
    dish_2_desc: 'Deep broth, springy noodles, and marinated egg.',
    dish_3_code: '03 / Bistro',
    dish_3_title: 'Bistro Burger',
    dish_3_desc: 'Juicy beef, caramelized onion, and a mild glaze.',
    dish_4_code: '04 / Plant-Based',
    dish_4_title: 'Veggie Rolls',
    dish_4_desc: 'Avocado, cucumber, and sesame for a light choice.',
    rituals_tag: 'Culinary Rituals',
    rituals_title: 'Pairings & evening pace',
    rituals_cta: 'All rituals →',
    ritual_1_title: 'Golden Hour',
    ritual_1_desc: 'Chilled teas and first salmon bites before the main course.',
    ritual_2_title: 'Umami Contrast',
    ritual_2_desc: 'Smoked soy glaze, chili oil, and toasted sesame.',
    ritual_3_title: 'Shared Table',
    ritual_3_desc: 'Slender platters, warm broths, and unhurried nights.',
    reels_title: 'Tanaka Bistro in motion',
    reels_cta: 'Instagram profile',
    reel_1_desc: 'Hand-rolled to order with a clean finishing cut.',
    reel_2_desc: 'Steam rising from the bowl and layered spice.',
    reel_3_desc: 'A quick look at the bistro staples from our kitchen.',
    about_tag: 'About',
    about_title: 'Japanese counter precision, Niš bistro warmth',
    about_desc: 'Every evening at Tanaka Bistro we pair balanced rolls, rich broths, and craft burgers in a relaxed setting.',
    about_link: 'Read story →',
    contact_tag: 'Contact',
    contact_hours: 'Mon – Sun: 12:00 – 23:00',
    contact_cta: 'Details & location',
    footer_demo: 'Demo preview – only the home page is shown.',
    toast_msg: 'Demo preview – page under construction'
  }
};

document.addEventListener('DOMContentLoaded', () => {
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');
  const langSlider = document.getElementById('langSlider');
  const langPill = document.getElementById('langSliderPill');
  const langOptions = langSlider ? Array.from(langSlider.querySelectorAll('.lang-option')) : [];
  const demoLinks = document.querySelectorAll('.demo-link');
  const toast = document.getElementById('demoToast');
  let currentLang = 'sr';
  let toastTimer = null;
  let dragging = false;
  let dragStartX = 0;
  let dragCurrentX = 0;
  let dragMoved = false;
  let maxTravel = 0;

  const setPillPosition = (px) => {
    if (!langPill) return;
    langPill.style.transform = `translateX(${px}px)`;
  };

  const clearPillPosition = () => {
    if (!langPill) return;
    langPill.style.transform = '';
  };

  const applyLanguage = (lang) => {
    const targetLang = lang === 'en' ? 'en' : 'sr';
    const dict = translations[targetLang];
    currentLang = targetLang;
    document.documentElement.lang = targetLang;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.textContent = dict[key];
      }
    });

    if (langSlider) {
      langSlider.setAttribute('data-lang', targetLang);
    }

    clearPillPosition();

    langOptions.forEach((btn) => {
      const active = btn.getAttribute('data-lang-choice') === targetLang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
  };

  if (langSlider && langPill) {
    langOptions.forEach((btn) => {
      btn.addEventListener('click', (event) => {
        event.stopPropagation();
        if (dragMoved) {
          dragMoved = false;
          return;
        }
        const choice = btn.getAttribute('data-lang-choice');
        if (choice && choice !== currentLang) {
          applyLanguage(choice);
        }
      });
    });

    const onPointerMove = (event) => {
      if (!dragging) return;
      dragCurrentX = event.clientX;
      const dx = dragCurrentX - dragStartX;
      if (Math.abs(dx) > 6) {
        dragMoved = true;
      }
      if (!dragMoved) return;

      const base = currentLang === 'en' ? maxTravel : 0;
      const next = Math.min(maxTravel, Math.max(0, base + dx));
      setPillPosition(next);
    };

    const onPointerUp = () => {
      if (!dragging) return;
      dragging = false;
      langSlider.classList.remove('dragging');
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);

      if (dragMoved) {
        const dx = dragCurrentX - dragStartX;
        const threshold = Math.max(12, maxTravel * 0.35);
        if (currentLang === 'sr' && dx > threshold) {
          applyLanguage('en');
        } else if (currentLang === 'en' && dx < -threshold) {
          applyLanguage('sr');
        } else {
          applyLanguage(currentLang);
        }
        window.setTimeout(() => {
          dragMoved = false;
        }, 40);
      }
    };

    langSlider.addEventListener('pointerdown', (event) => {
      if (event.button !== 0 && event.pointerType === 'mouse') return;
      dragging = true;
      dragMoved = false;
      dragStartX = event.clientX;
      dragCurrentX = event.clientX;
      maxTravel = Math.max(0, langSlider.clientWidth - langPill.offsetWidth - 6);
      langSlider.classList.add('dragging');
      window.addEventListener('pointermove', onPointerMove);
      window.addEventListener('pointerup', onPointerUp);
      window.addEventListener('pointercancel', onPointerUp);
    });
  }

  if (navToggle && mainNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

  const showToast = () => {
    if (!toast) return;
    toast.textContent = translations[currentLang].toast_msg;
    toast.classList.add('show');
    toast.setAttribute('aria-hidden', 'false');

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
      toast.setAttribute('aria-hidden', 'true');
    }, 2600);
  };

  demoLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      if (mainNav && mainNav.classList.contains('open')) {
        mainNav.classList.remove('open');
        navToggle?.setAttribute('aria-expanded', 'false');
      }
      showToast();
    });
  });

  const heroVideo = document.getElementById('heroVideo');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (heroVideo && prefersReducedMotion) {
    heroVideo.pause();
    heroVideo.removeAttribute('autoplay');
  }
});