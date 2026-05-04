var menuContainer = document.getElementById("menuItems");
var searchInput = document.getElementById("search");
var sortSelect = document.getElementById("sort");

// Funkcija za osvezavanje menija (poziva se iz language.js)
function refreshMenu() {
  if (aktivnaLista && aktivnaLista.length > 0) {
    renderMenu(aktivnaLista);
  }
}

var path = window.location.pathname.toLowerCase();

var aktivnaKategorija = "";

if (path.includes("predjela")) aktivnaKategorija = "Предјела";
if (path.includes("glavno-jelo")) aktivnaKategorija = "Главна јела";
if (path.includes("dezert")) aktivnaKategorija = "Дезерти";
if (path.includes("pice")) aktivnaKategorija = "Пиће";

var aktivnaLista = [];

function getButtonText(key) {
  try {
    const lang = localStorage.getItem('selectedLanguage') || 'sr';
    if (translations && translations[lang] && translations[lang][key]) {
      return translations[lang][key];
    }
  } catch(e) {}
  return key === 'details' ? 'Детаљи' : 'Додај у корпу';
}

function renderMenu(list) {
  if (!menuContainer) return;
  menuContainer.innerHTML = "";

  if (!list || list.length === 0) {
    menuContainer.innerHTML = '<p class="text-center">Нема производа.</p>';
    return;
  }

  const detailsText = getButtonText('details');
  const addText = getButtonText('addToCart');

  list.forEach(dish => {
    menuContainer.innerHTML += '<div class="col-md-4 mb-4">' +
      '<div class="card h-100">' +
      '<img src="' + dish.image + '" class="card-img-top" alt="' + dish.name + '">' +
      '<div class="card-body text-center">' +
      '<h5 class="card-title">' + dish.name + '</h5>' +
      '<p class="text-muted">' + dish.category + '</p>' +
      '<p>⭐ ' + dish.rating + '</p>' +
      '<p><strong>' + dish.small + ' RSD</strong></p>' +
      '<a href="dish.html?id=' + dish.id + '" class="btn btn-outline-danger w-100 mb-2">' + detailsText + '</a>' +
      '<button class="btn btn-danger w-100" onclick="addToCart(' + dish.id + ')">' + addText + '</button>' +
      '</div></div></div>';
  });
}

if (aktivnaKategorija !== "") {
  aktivnaLista = dishes.filter(d => d.category === aktivnaKategorija);
} else {
  aktivnaLista = [...dishes];
}

renderMenu(aktivnaLista);

if (searchInput) {
  searchInput.addEventListener("input", () => {
    const value = searchInput.value.toLowerCase();
    const filtered = aktivnaLista.filter(d => d.name.toLowerCase().includes(value));
    renderMenu(filtered);
  });
}

if (sortSelect) {
  sortSelect.addEventListener("change", () => {
    let sorted = [...aktivnaLista];
    if (sortSelect.value === "price") {
      sorted.sort((a, b) => a.small - b.small);
    } else {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    }
    renderMenu(sorted);
  });
}
