/* MASTER KEY — main interactions */
(function () {
  "use strict";

  /* Splash / entry page — shown on every visit */
  var splash = document.getElementById("splash");
  var splashEnter = document.getElementById("splashEnter");
  if (splash && splashEnter) {
    splashEnter.addEventListener("click", function () {
      splash.classList.add("gone");
      document.body.classList.remove("splash-open");
      window.setTimeout(function () { splash.style.display = "none"; }, 850);
    });
  }

  /* Mobile menu */
  var menuBtn = document.getElementById("menuBtn");
  var mobileMenu = document.getElementById("mobileMenu");
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener("click", function () {
      var open = mobileMenu.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    mobileMenu.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        mobileMenu.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      }
    });
  }


  /* Gallery — repository photos use relative paths; the seven
     external images from the original page are preserved as links. */
  var galleryItems = [
    { src: "FB_IMG_1761049178877.jpg", group: "ours" },
    { src: "FB_IMG_1761049184267.jpg", group: "ours" },
    { src: "FB_IMG_1761049192669.jpg", group: "ours" },
    { src: "FB_IMG_1761049200237.jpg", group: "ours" },
    { src: "FB_IMG_1761049209834.jpg", group: "ours" },
    { src: "FB_IMG_1761049509317.jpg", group: "ours" },
    { src: "FB_IMG_1761049522613.jpg", group: "ours" },
    { src: "FB_IMG_1761049543215.jpg", group: "ours" },
    { src: "FB_IMG_1761049589704.jpg", group: "ours" },
    { src: "FB_IMG_1761049596172.jpg", group: "ours" },
    { src: "FB_IMG_1761049633995.jpg", group: "ours" },
    { src: "FB_IMG_1761049640419.jpg", group: "ours" },
    { src: "FB_IMG_1761049676736.jpg", group: "ours" },
    { src: "https://localcarkeynkeys.com/wp-content/uploads/2025/05/Car-key-extraction-in-LA-1024x512.jpg", group: "more" },
    { src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTo5PNZgW_cTMMXVZSB3ANpndSHxuEkU1_D8j1GhACsEwfwUee2fZMpgR40&s=10", group: "more" },
    { src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGXTolL0vCLsb2FquCLZLDdSUmRHmgocjgJfqYZ6Lm3A&s=10", group: "more" },
    { src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS87HUMdX5qJQWQ1wFzgZBYaPBqeC9_gGppV7-56ysTLQ&s=10", group: "more" },
    { src: "https://smarttechlocksmiths.co.uk/wp-content/uploads/2024/05/PROGRAMMING-MY-EXISTING-KEYS-FOR-ANOTHER-CAR.jpg", group: "more" },
    { src: "https://www.locksmithkeyless.com/cdn/shop/articles/locksmithkeyless-347609-car-key-programming-blogbanner1.jpg?v=1731335152&width=1600", group: "more" },
    { src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFi1a5IVDndMMW5FRtnWAmkxEd9fnxFyXdF4MTpoy7BLCy7KlQ5mahIbaQ&s=10", group: "more" }
  ];

  var grid = document.getElementById("galleryGrid");
  var lightbox = document.getElementById("lightbox");
  var lbImg = document.getElementById("lbImg");
  var visibleItems = galleryItems.slice();
  var current = 0;

  function show(i) {
    if (!visibleItems.length) return;
    current = (i + visibleItems.length) % visibleItems.length;
    lbImg.src = visibleItems[current].src;
  }
  function openLb(i) {
    show(i);
    lightbox.classList.add("open");
    document.body.style.overflow = "hidden";
  }
  function closeLb() {
    lightbox.classList.remove("open");
    document.body.style.overflow = "";
  }

  if (grid) {
    galleryItems.forEach(function (item, i) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.dataset.group = item.group;
      btn.setAttribute("aria-label", "تكبير صورة من معرض الأعمال " + (i + 1));
      var img = document.createElement("img");
      img.src = item.src;
      img.alt = "Master Key Work";
      img.loading = "lazy";
      img.onerror = function () {
        this.onerror = null;
        this.src = "https://placehold.co/600x800/e8f4fe/0b63ce?text=MASTER+KEY";
      };
      btn.appendChild(img);
      btn.addEventListener("click", function () {
        openLb(visibleItems.indexOf(item));
      });
      grid.appendChild(btn);
    });

    document.querySelectorAll(".gal-filters button").forEach(function (filterBtn) {
      filterBtn.addEventListener("click", function () {
        document.querySelectorAll(".gal-filters button").forEach(function (b) {
          b.classList.remove("active");
        });
        filterBtn.classList.add("active");
        var f = filterBtn.dataset.filter;
        visibleItems = galleryItems.filter(function (item) {
          return f === "all" || item.group === f;
        });
        grid.querySelectorAll("button").forEach(function (btn) {
          btn.classList.toggle("hidden", f !== "all" && btn.dataset.group !== f);
        });
      });
    });
  }

  if (lightbox) {
    document.getElementById("lbClose").addEventListener("click", closeLb);
    document.getElementById("lbPrev").addEventListener("click", function () { show(current - 1); });
    document.getElementById("lbNext").addEventListener("click", function () { show(current + 1); });
    lightbox.addEventListener("click", function (e) { if (e.target === lightbox) closeLb(); });
    document.addEventListener("keydown", function (e) {
      if (!lightbox.classList.contains("open")) return;
      if (e.key === "Escape") closeLb();
      if (e.key === "ArrowLeft") show(current + 1);
      if (e.key === "ArrowRight") show(current - 1);
    });
    var touchX = null;
    lightbox.addEventListener("touchstart", function (e) { touchX = e.touches[0].clientX; }, { passive: true });
    lightbox.addEventListener("touchend", function (e) {
      if (touchX === null) return;
      var dx = e.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) > 45) show(current + (dx < 0 ? 1 : -1));
      touchX = null;
    }, { passive: true });
  }

  /* Reveal on scroll */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("visible");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  }
})();
