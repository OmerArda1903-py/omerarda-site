document.addEventListener("DOMContentLoaded", () => {
  // Tema (Dark / Light) Değiştirme
  const themeToggle = document.getElementById("themeToggle");
  const savedTheme = localStorage.getItem("theme");

  if (savedTheme === "dark") {
    document.body.classList.add("dark");
    themeToggle.textContent = "☀️";
  }

  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    const isDark = document.body.classList.contains("dark");
    themeToggle.textContent = isDark ? "☀️" : "🌙";
    localStorage.setItem("theme", isDark ? "dark" : "light");
  });

  // Hero Butonu Etkileşimi
  const helloBtn = document.getElementById("helloBtn");
  const helloMsg = document.getElementById("helloMsg");
  const messages = [
    "Harika! JavaScript sorunsuz çalışıyor 🚀",
    "Django + JS ikilisi hazır!",
    "Bir daha tıklamak ister misin? 😄",
  ];
  let clickCount = 0;

  helloBtn.addEventListener("click", () => {
    helloMsg.textContent = messages[clickCount % messages.length];
    clickCount++;
  });

  // İletişim Formu (Örnek Frontend Doğrulama)
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("nameInput").value.trim();
    formStatus.textContent = `Teşekkürler ${name}, mesajın alındı!`;
    contactForm.reset();
  });
});