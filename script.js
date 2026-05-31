const modeBtn = document.getElementById("modeBtn");
const contactForm = document.getElementById("contactForm");
const message = document.getElementById("message");

modeBtn.addEventListener("click", function () {
  document.body.classList.toggle("light-mode");

  if (document.body.classList.contains("light-mode")) {
    modeBtn.innerHTML = "☀️ Mode";
  } else {
    modeBtn.innerHTML = "🌙 Mode";
  }
});

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const nama = document.getElementById("nama").value;
  const email = document.getElementById("email").value;
  const pesan = document.getElementById("pesan").value;

  if (nama === "" || email === "" || pesan === "") {
    message.innerHTML = "Harap isi semua data terlebih dahulu!";
  } else {
    message.innerHTML = "Pesan berhasil dikirim. Terima kasih, " + nama + " 😄";
    contactForm.reset();
  }
});

const revealElements = document.querySelectorAll(".reveal");

window.addEventListener("scroll", function () {
  revealElements.forEach(function (element) {
    const windowHeight = window.innerHeight;
    const elementTop = element.getBoundingClientRect().top;

    if (elementTop < windowHeight - 100) {
      element.classList.add("active");
    }
  });
});

let a = 5;
const b = 10;
let result = a + b;

console.log("Hasil penjumlahan:", result);

if (a < b && result === 15) {
  console.log("Kondisi terpenuhi!");
}

for (let i = 1; i <= 5; i++) {
  console.log("Perulangan ke:", i);
}