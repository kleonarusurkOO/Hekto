const switcher = document.getElementById("languageSwitcher");

switcher.addEventListener("change", (e) => {
  const lang = e.target.value;

  if (lang === "ru") {
    window.location.href = "indexRu.html";
  } else if (lang === "uz") {
    window.location.href = "indexUz.html";
  } else{
    window.location.href = "index.html";
  }
});

localStorage.setItem("page", page);

const PagesSwitcher= document.getElementById("Pages");

PagesSwitcher.addEventListener("change", (e) => {
  const page = e.target.value;

  if (page === "ShopGrid") {
    window.location.href = "/webside/webside/shopgrid.html";
  } else if (page === "uz") {
    window.location.href = "indexUz.html";
  } else{
    window.location.href = "index.html";
  }
});

localStorage.setItem("lang", lang);

