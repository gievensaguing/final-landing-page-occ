// ===== ELEMENTS =====
const navLinks = document.getElementById("navLinks");
const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lbImg");
const toTop = document.getElementById("toTop");


// ===== FUNCTIONS (gitawag gikan sa HTML onclick) =====

// Ablihi o sirhi ang menu
function toggleMenu() {
  navLinks.classList.toggle("open");
}

// Balik sa ibabaw sa page
function goToTop() {
  window.scrollTo(0, 0);
}

// Ipakita ang popup uban ang gi-click nga picture
function openLightbox(imageSource) {
  lbImg.src = imageSource;
  lightbox.style.display = "grid";
}

// Itago ang popup
function closeLightbox() {
  lightbox.style.display = "none";
}

function toMap(){
  window.location.href = "https://www.bing.com/maps/search?name=Opol+Community+College&mepi=0%7E%7EEmbedded%7ELargeMapLink&FORM=MPSRPL&style=r&ss=id.ypid%3AYNC90E0A65D71A59B9&q=Opol+Community+College&ppois=8.521718978881836_124.57251739501953_Opol+Community+College&cp=8.521719%7E124.572517&lvl=15"
}

// ===== SCROLL (dili pwede sa HTML onclick) =====

// Ipakita ang back-to-top button kung molapas na sa 300px ang scroll
window.onscroll = function () {
  if (window.scrollY > 300) {
    toTop.classList.add("show");
  } else {
    toTop.classList.remove("show");
  }
};

// ===== FOOTER YEAR =====
document.getElementById("year").textContent = new Date().getFullYear();