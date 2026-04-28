


const switcher = document.getElementById("languageSwitcher");

switcher.addEventListener("change", (e) => {
  const lang = e.target.value;

  if (lang === "en") {
    window.location.href = "index.html";
  } else if (lang === "uz") {
    window.location.href = "indexUz.html";
  } else{
    window.location.href = "indexRu.html";
  }
});

localStorage.setItem("lang", lang);

