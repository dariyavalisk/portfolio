const canvas = document.getElementById('stars');
const ctx = canvas.getContext('2d');

let stars = [];
const STAR_COUNT = 120;

function randomRange(min, max) {
  return Math.random() * (max - min) + min;
}

class Star {
  constructor() {
    this.reset();
  }
  reset() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = randomRange(0.5, 1.5);
    this.speed = randomRange(0.05, 0.15);
    this.alpha = randomRange(0.3, 0.8);
    this.alphaChange = randomRange(0.002, 0.008);
    this.increasing = Math.random() > 0.5;
  }
  update() {
    this.x -= this.speed;
    if (this.x < 0) {
      this.x = canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = randomRange(0.5, 1.5);
      this.speed = randomRange(0.05, 0.15);
    }
    // twinkle effect
    if(this.increasing){
      this.alpha += this.alphaChange;
      if(this.alpha >= 0.8){
        this.alpha = 0.8;
        this.increasing = false;
      }
    } else {
      this.alpha -= this.alphaChange;
      if(this.alpha <= 0.3){
        this.alpha = 0.3;
        this.increasing = true;
      }
    }
  }
  draw() {
    ctx.beginPath();
    ctx.fillStyle = `rgba(255, 255, 255, ${this.alpha})`;
    ctx.shadowColor = 'white';
    ctx.shadowBlur = 5;
    ctx.arc(this.x, this.y, this.size, 0, 2 * Math.PI);
    ctx.fill();
  }
}

function initStars() {
  stars = [];
  for(let i = 0; i < STAR_COUNT; i++) {
    stars.push(new Star());
  }
}

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  initStars();
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for(let star of stars) {
    star.update();
    star.draw();
  }
  requestAnimationFrame(animate);
}

window.addEventListener('resize', resizeCanvas);

resizeCanvas();
animate();
// Toggle mobile nav
const toggleButton = document.getElementById("menu-toggle");
const nav = document.querySelector(".main-nav");
const navLinks = document.querySelectorAll(".nav-link");

toggleButton.addEventListener("click", () => {
  nav.classList.toggle("show");
});

// Close nav when a link is clicked
navLinks.forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("show");
  });
});
// Enable GSAP
gsap.registerPlugin(ScrollTrigger);

// Animate every <section> as you scroll
gsap.utils.toArray("section").forEach(section => {
  gsap.from(section, {
    opacity: 0,      // start invisible
    y: 50,           // start slightly lower
    duration: 1,     
    ease: "power3.out",
    scrollTrigger: {
      trigger: section,
      start: "top 80%", // start animation when section is near viewport
    }
  });
});
