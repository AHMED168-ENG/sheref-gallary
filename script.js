// رقم الواتساب - غيّر الرقم هنا
const WHATSAPP_NUMBER = "201557216366"; // ضع رقمك هنا

// متغيرات عامة
let currentCategory = "all";
let isMobileMenuOpen = false;

// تحميل الصفحة
document.addEventListener("DOMContentLoaded", function () {
  initializeWebsite();
});

// تهيئة الموقع
function initializeWebsite() {
  // تعيين السنة الحالية
  document.getElementById("current-year").textContent =
    new Date().getFullYear();

  // تحميل المنتجات
  loadProducts();

  // إعداد مرشحات الأقسام
  setupCategoryFilters();

  // إعداد التنقل السلس
  setupSmoothScrolling();

  // إعداد الانيميشن عند التمرير
  setupScrollAnimations();
}

// تحميل المنتجات
function loadProducts(category = "all") {
  const productsGrid = document.getElementById("products-grid");
  const filteredProducts = getProductsByCategory(category);

  // مسح المحتوى الحالي
  productsGrid.innerHTML = "";

  // إضافة المنتجات
  filteredProducts.forEach((product, index) => {
    const productCard = createProductCard(product, index);
    productsGrid.appendChild(productCard);
  });

  // إضافة انيميشن
  setTimeout(() => {
    const cards = productsGrid.querySelectorAll(".product-card");
    cards.forEach((card, index) => {
      setTimeout(() => {
        card.style.opacity = "1";
        card.style.transform = "translateY(0)";
      }, index * 100);
    });
  }, 50);
}

// إنشاء بطاقة منتج
function createProductCard(product, index) {
  const card = document.createElement("div");
  card.className = "product-card";
  card.style.opacity = "0";
  card.style.transform = "translateY(20px)";
  card.style.transition = "all 0.6s ease-out";

  card.innerHTML = `
        <div class="product-image">
            <img src="${product.image}" alt="${product.name}" loading="lazy">
            <div class="product-badge">
                ${getCategoryName(product.category)}
            </div>
        </div>
        <div class="product-content">
            <h3 class="product-title">${product.name}</h3>
            <div class="product-rating">
                <div class="stars">
                    ${generateStars(5)}
                </div>
                <span class="rating-text">(4.9)</span>
            </div>
            <p class="product-description">${product.description}</p>
            <div class="product-features">
                <h4 class="features-title">المميزات:</h4>
                <ul class="features-list">
                    ${product.features
                      .slice(0, 3)
                      .map((feature) => `<li>${feature}</li>`)
                      .join("")}
                </ul>
            </div>
        </div>
        <div class="product-footer">
            <div class="product-price">
                <div class="price-main">${formatPrice(product.price)}</div>
                <div class="price-subtitle">شامل التركيب والضمان</div>
            </div>
            <button class="btn-inquiry" onclick="inquireAboutProduct('${
              product.name
            }', ${product.price})">
                <i class="fab fa-whatsapp"></i>
                استفسار
            </button>
        </div>
    `;

  return card;
}

// توليد النجوم
function generateStars(count) {
  return Array.from(
    { length: count },
    () => '<i class="fas fa-star star"></i>'
  ).join("");
}

// إعداد مرشحات الأقسام
function setupCategoryFilters() {
  const filterButtons = document.querySelectorAll(".filter-btn");

  filterButtons.forEach((button) => {
    button.addEventListener("click", function () {
      // إزالة الفئة النشطة من جميع الأزرار
      filterButtons.forEach((btn) => btn.classList.remove("active"));

      // إضافة الفئة النشطة للزر المضغوط
      this.classList.add("active");

      // تحديث الفئة الحالية
      currentCategory = this.dataset.category;

      // تحميل المنتجات
      loadProducts(currentCategory);
    });
  });
}

// وظائف الواتساب
function openWhatsApp() {
  const message = "السلام عليكم، أريد الاستفسار عن خدماتكم في صناعة الأثاث";
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    message
  )}`;
  window.open(whatsappUrl, "_blank");
}

function openWhatsAppCustom() {
  const message = "السلام عليكم، أريد تصميم أثاث مخصص";
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    message
  )}`;
  window.open(whatsappUrl, "_blank");
}

function inquireAboutProduct(productName, price) {
  const message = `السلام عليكم، أريد الاستفسار عن ${productName} بسعر ${formatPrice(
    price
  )}`;
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    message
  )}`;
  window.open(whatsappUrl, "_blank");
}

// وظائف التواصل الأخرى
function callPhone() {
  window.location.href = `tel:+${WHATSAPP_NUMBER}`;
}

function sendEmail() {
  window.location.href = "mailto:info@carpenter.com";
}

// وظائف التنقل
function scrollToProducts() {
  document.getElementById("products").scrollIntoView({
    behavior: "smooth",
  });
}

// قائمة الموبايل
function toggleMobileMenu() {
  const mobileNav = document.getElementById("mobile-nav");
  const menuIcon = document.getElementById("menu-icon");

  isMobileMenuOpen = !isMobileMenuOpen;

  if (isMobileMenuOpen) {
    mobileNav.classList.add("active");
    menuIcon.className = "fas fa-times";
  } else {
    mobileNav.classList.remove("active");
    menuIcon.className = "fas fa-bars";
  }
}

function closeMobileMenu() {
  const mobileNav = document.getElementById("mobile-nav");
  const menuIcon = document.getElementById("menu-icon");

  isMobileMenuOpen = false;
  mobileNav.classList.remove("active");
  menuIcon.className = "fas fa-bars";
}

// إعداد التنقل السلس
function setupSmoothScrolling() {
  // التنقل للروابط
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  });
}

// إعداد انيميشن التمرير
function setupScrollAnimations() {
  // مراقب التقاطع للانيميشن
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  }, observerOptions);

  // مراقبة العناصر القابلة للانيميشن
  const animatedElements = document.querySelectorAll(
    ".section-header, .stat-card, .feature-card, .contact-card"
  );
  animatedElements.forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "all 0.8s ease-out";
    observer.observe(el);
  });
}

// تحديث الهيدر عند التمرير
window.addEventListener("scroll", function () {
  const header = document.querySelector(".header");
  if (window.scrollY > 100) {
    header.style.background = "rgba(250, 248, 245, 0.98)";
    header.style.boxShadow = "0 4px 20px rgba(93, 58, 26, 0.1)";
  } else {
    header.style.background = "rgba(250, 248, 245, 0.95)";
    header.style.boxShadow = "none";
  }
});

// معالجة الأخطاء للصور
document.addEventListener("DOMContentLoaded", function () {
  const images = document.querySelectorAll("img");
  images.forEach((img) => {
    img.addEventListener("error", function () {
      // صورة احتياطية في حالة فشل تحميل الصورة
      this.src =
        'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect fill="%23f5f0e8" width="400" height="300"/><text x="50%" y="50%" font-family="Arial" font-size="18" fill="%236b5b4f" text-anchor="middle" dominant-baseline="central">صورة المنتج</text></svg>';
    });
  });
});

// إضافة مؤثرات بصرية للأزرار
document.addEventListener("DOMContentLoaded", function () {
  // إضافة تأثير النقر للأزرار
  const buttons = document.querySelectorAll("button");
  buttons.forEach((button) => {
    button.addEventListener("click", function (e) {
      // إنشاء تأثير الموجة
      const ripple = document.createElement("span");
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;

      ripple.style.cssText = `
                position: absolute;
                border-radius: 50%;
                background: rgba(255,255,255,0.3);
                transform: scale(0);
                animation: ripple 0.6s linear;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                pointer-events: none;
            `;

      // إضافة ستايل الانيميشن إذا لم يكن موجوداً
      if (!document.querySelector("#ripple-style")) {
        const style = document.createElement("style");
        style.id = "ripple-style";
        style.textContent = `
                    @keyframes ripple {
                        to {
                            transform: scale(4);
                            opacity: 0;
                        }
                    }
                `;
        document.head.appendChild(style);
      }

      // إضافة position relative للزر إذا لم يكن موجوداً
      if (getComputedStyle(this).position === "static") {
        this.style.position = "relative";
      }
      this.style.overflow = "hidden";

      this.appendChild(ripple);

      // إزالة التأثير بعد انتهاء الانيميشن
      setTimeout(() => {
        ripple.remove();
      }, 600);
    });
  });
});

// إضافة تأثيرات التمرير المتقدمة
window.addEventListener("scroll", function () {
  const scrolled = window.pageYOffset;
  const parallax = document.querySelector(".hero-background");
  const speed = scrolled * 0.5;

  if (parallax) {
    parallax.style.transform = `translateY(${speed}px)`;
  }
});

// تحسين الأداء: تحميل الصور الكسول
function setupLazyLoading() {
  if ("IntersectionObserver" in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.classList.remove("lazy");
          imageObserver.unobserve(img);
        }
      });
    });

    const lazyImages = document.querySelectorAll("img[data-src]");
    lazyImages.forEach((img) => imageObserver.observe(img));
  }
}
