const darkBtn = document.querySelector("#dark-btn");
const lightBtn = document.querySelector("#light-btn");

function toggleTheme() {
  document.body.classList.toggle("dark-mode");

  // Holatni xotiraga saqlash
  const isDark = document.body.classList.contains("dark-mode");
  localStorage.setItem("theme", isDark ? "dark" : "light");
}

// Har ikkala tugmaga ham bir xil funksiyani biriktiramiz
darkBtn.addEventListener("click", toggleTheme);
lightBtn.addEventListener("click", toggleTheme);

// Sahifa yangilanganda holatni tiklash
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark-mode");
}
