document.addEventListener("DOMContentLoaded", () => {
  const counters = document.querySelectorAll(".stat-value");
  let animated = false;

  
  function animateCount(el, target, duration = 1000) {
    let start = 0;
    const stepTime = 16; 
    const increment = target / (duration / stepTime);

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        start = target;
        clearInterval(timer);
      }
      el.textContent = Math.floor(start).toLocaleString(); 
    }, stepTime);
  }

  
  const section = document.querySelector(".achievements-section");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !animated) {
        animated = true;
        counters.forEach((counter) => {
          const target = +counter.getAttribute("data-target");
          animateCount(counter, target, 1000);
        });
      }
    });
  });

  if (section) observer.observe(section);
});


document.addEventListener("DOMContentLoaded", () => {
  const carousel = document.querySelector(".hero-illustration");
  const images = Array.from(carousel.querySelectorAll("img"));
  let currentIndex = 0;
  const speed = 3000; // смена каждые 3 секунды

  // Стили для карусели
  carousel.style.position = "relative";
  carousel.style.overflow = "hidden";
  carousel.style.width = "100%";
  carousel.style.height = "350px"; // можно под свои размеры
  carousel.style.display = "flex";

  images.forEach(img => {
    img.style.minWidth = "100%"; // одно изображение занимает всю ширину блока
    img.style.transition = "transform 0.8s ease"; // плавный сдвиг
  });

  function nextSlide() {
    currentIndex = (currentIndex + 1) % images.length;
    const offset = -currentIndex * 100; // сдвигаем на ширину одного изображения
    images.forEach(img => {
      img.style.transform = `translateX(${offset}%)`;
    });
  }

  setInterval(nextSlide, speed);
});
