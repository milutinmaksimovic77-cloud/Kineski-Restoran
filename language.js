const translations = {
  sr: {
    home: "Почетна",
    menu: "Јеловник",
    appetizers: "Предјела",
    mainDishes: "Главна јела",
    desserts: "Дезерти",
    drinks: "Пиће",
    gallery: "Галерија",
    account: "Мој налог",
    about: "О нама",
    welcome: "Добродошли у Dragon Garden",
    slogan: "Најбоља кинеска храна у граду",
    viewMenu: "Погледај јеловник",
    news: "Актуелности",
    news1: "🥡 Нови специјалитети",
    news2: "🔥 Попуст 20%",
    news3: "⭐ Нове оцене гостију",
    menuTitle: "Јеловник",
    searchPlaceholder: "Претрага по називу",
    sortName: "Сортирај по називу",
    sortPrice: "Сортирај по цени",
    downloadPdf: "Преузми јеловник (PDF)",
    galleryTitle: "Галерија ресторана",
    videoGalleryTitle: "Галерија видеа",
    videoCaption: "Турнеја ресторана",
    imagesTitle: "Слике",
    about_text: "Dragon Garden је модерна веб презентација кинеског ресторана, награђена за дизајн и корисничко искуство.",
    our_awards: "Наше награде",
    location: "Где се находимо",
    contact_phone: "📞 Контакт телефон: 064 123 456",
    video_error: "Ваш прегледач не подржава видео.",
    currency: "RSD",
    details: "Детаљи"
  },
  en: {
    home: "Home",
    menu: "Menu",
    appetizers: "Appetizers",
    mainDishes: "Main Dishes",
    desserts: "Desserts",
    drinks: "Drinks",
    gallery: "Gallery",
    account: "My Account",
    about: "About Us",
    welcome: "Welcome to Dragon Garden",
    slogan: "The best Chinese food in town",
    viewMenu: "View Menu",
    news: "News",
    news1: "🥡 New Specials",
    news2: "🔥 20% Discount",
    news3: "⭐ New Guest Ratings",
    menuTitle: "Menu",
    searchPlaceholder: "Search by name",
    sortName: "Sort by name",
    sortPrice: "Sort by price",
    downloadPdf: "Download menu (PDF)",
    galleryTitle: "Restaurant Gallery",
    videoGalleryTitle: "Video Gallery",
    videoCaption: "Restaurant Tour",
    imagesTitle: "Images",
    about_text: "Dragon Garden is a modern website presentation of a Chinese restaurant, awarded for design and user experience.",
    our_awards: "Our Awards",
    location: "Location",
    contact_phone: "📞 Contact Phone: 064 123 456",
    video_error: "Your browser does not support video.",
    currency: "RSD",
    details: "Details"
  }
};

function setLanguage(lang) {
 
  localStorage.setItem('selectedLanguage', lang);

  document.querySelectorAll("[data-lang]").forEach(el => {
    const key = el.getAttribute("data-lang");

    if (key === "menu") {
      el.textContent = translations[lang].menu;
    } else if (translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });

  const searchInput = document.getElementById("search");
  if (searchInput) {
    searchInput.setAttribute("placeholder", translations[lang].searchPlaceholder);
  }


  const sortSelect = document.getElementById("sort");
  if (sortSelect) {
    if(sortSelect.options.length >= 2){
      sortSelect.options[0].text = translations[lang].sortName;
      sortSelect.options[1].text = translations[lang].sortPrice;
    }
  }


  const pdfButton = document.querySelector("a.btn-outline-danger");
  if (pdfButton) {
    pdfButton.textContent = translations[lang].downloadPdf;
  }

  // Osvezi meni na stranicama sa jelima
  if (typeof refreshMenu === 'function') {
    refreshMenu();
  }
}


const savedLang = localStorage.getItem('selectedLanguage') || 'sr';
setLanguage(savedLang);
