(function() {
  function initDish() {
    // Provera da li su jela učitana
    if (typeof dishes === 'undefined') {
      console.error("Greška: data.js nije učitan");
      const nameEl = document.getElementById("dishName");
      if (nameEl) nameEl.textContent = "Greška: Jela nisu učitana.";
      return;
    }

    // Učitavanje ID-a jela iz URL-a
    const params = new URLSearchParams(window.location.search);
    const dishId = parseInt(params.get("id"));

    if (isNaN(dishId)) {
      console.error("Neispravan ID jela:", params.get("id"));
      const nameEl = document.getElementById("dishName");
      if (nameEl) nameEl.textContent = "Greška: Neispravan ID jela.";
      return;
    }

    // Pronalazak jela u nizu
    const dish = dishes.find(d => d.id === dishId);

    // Prikaz jela ako je pronađeno
    if (dish) {
      console.log("Pronađeno jelo:", dish);
      
      // Slika
      const img = document.getElementById("dishImage");
      if (img) {
        img.src = dish.image;
        img.onerror = function() {
          console.error("Slika se ne može učitati:", dish.image);
          img.alt = "Slika nije dostupna";
          img.style.display = "none";
        };
      }
      
      // Naziv
      const name = document.getElementById("dishName");
      if (name) name.textContent = dish.name;
      
      // Kategorija
      const cat = document.getElementById("dishCategory");
      if (cat) cat.textContent = dish.category;
      
      // Opis
      const desc = document.getElementById("dishDescription");
      if (desc) desc.textContent = dish.description;
      
      // Cene
      const small = document.getElementById("dishPriceSmall");
      if (small) small.textContent = dish.small;
      
      const large = document.getElementById("dishPriceLarge");
      if (large) large.textContent = dish.large;
      
    } else {
      console.error("Jelo nije pronađeno za ID:", dishId);
      const nameEl = document.getElementById("dishName");
      if (nameEl) nameEl.textContent = "Jelo nije pronađeno.";
      const imgEl = document.getElementById("dishImage");
      if (imgEl) imgEl.style.display = "none";
    }
  }

  // Pokretanje kada se DOM učita
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initDish);
  } else {
    initDish();
  }
})();