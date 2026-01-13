const target = new Date("jan 14, 2026 23:59:59").getTime();

setInterval(() => {
  const now = new Date().getTime();
  const d = target - now;

  document.getElementById("days").innerText =
    Math.floor(d / (1000 * 60 * 60 * 24));
  document.getElementById("hours").innerText =
    Math.floor((d % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  document.getElementById("minutes").innerText =
    Math.floor((d % (1000 * 60 * 60)) / (1000 * 60));
  document.getElementById("seconds").innerText =
    Math.floor((d % (1000 * 60)) / 1000);
}, 1000);

const langBtn = document.getElementById('langBtn');
const langMenu = document.getElementById('langMenu');
const langFlag = document.getElementById('langFlag');
const langText = document.getElementById('langText');

// Toggle menu
langBtn.addEventListener('click', () => {
    langMenu.style.display =
        langMenu.style.display === 'block' ? 'none' : 'block';
});

// Change language
langMenu.querySelectorAll('li').forEach(item => {
    item.addEventListener('click', () => {
        langFlag.src = item.dataset.flag;
        langText.textContent = item.dataset.lang;
        langMenu.style.display = 'none';

        // OPTIONAL: save language
        localStorage.setItem('siteLang', item.dataset.lang);
    });
});

// Load saved language
window.addEventListener('load', () => {
    const savedLang = localStorage.getItem('siteLang');
    if (!savedLang) return;

    langMenu.querySelectorAll('li').forEach(item => {
        if (item.dataset.lang === savedLang) {
            langFlag.src = item.dataset.flag;
            langText.textContent = item.dataset.lang;
        }
    });
});

// Close on outside click
document.addEventListener('click', (e) => {
    if (!langBtn.contains(e.target) && !langMenu.contains(e.target)) {
        langMenu.style.display = 'none';
    }
});






const langSelect = document.getElementById("langSelect");

langSelect.addEventListener("change", function () {
    this.style.backgroundImage =
        "url('./flags/" + this.value + ".png')";
});



