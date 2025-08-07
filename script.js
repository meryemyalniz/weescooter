console.log("Web sitesi yüklendi.");



  
  let isScrolling;

  window.addEventListener('scroll', () => {
    document.querySelectorAll('.hovered').forEach(el => {
      el.classList.remove('hovered');
    });

    clearTimeout(isScrolling);
    isScrolling = setTimeout(() => {
    }, 100);
  });

  document.querySelectorAll('*').forEach(el => {
    el.addEventListener('mouseenter', () => {
      el.classList.add('hovered');
    });
    el.addEventListener('mouseleave', () => {
      el.classList.remove('hovered');
    });
  });























const showMoreBtn = document.getElementById("show-more-btn");

showMoreBtn.addEventListener("click", () => {
  const aboutSection = document.getElementById("about");
  aboutSection.scrollIntoView({ behavior: "smooth", block: "start" });
});




  let scrollIndex = 0;

  function scrollNext() {
  const container = document.getElementById("usageSteps");
  const boxWidth = container.querySelector(".usage-box").offsetWidth + 30;
  const totalBoxes = container.querySelectorAll(".usage-box").length;
  const visibleBoxes = 4;

  const maxScrolls = totalBoxes - visibleBoxes;

  scrollIndex++;

  if (scrollIndex > maxScrolls) {
    scrollIndex = 0; 
  }

  container.style.transform = `translateX(-${boxWidth * scrollIndex}px)`;
}


document.querySelector('.scroll-icon').addEventListener('mousedown', e => e.preventDefault());



let selectedRating = 0;

document.querySelectorAll('.star').forEach(star => {
  star.addEventListener('click', function () {
    selectedRating = parseInt(this.getAttribute('data-value'));
    document.querySelectorAll('.star').forEach(s => s.classList.remove('active'));
    for (let i = 0; i < selectedRating; i++) {
      document.querySelectorAll('.star')[i].classList.add('active');
    }
  });
});

document.getElementById('reviewForm').addEventListener('submit', function (event) {
  event.preventDefault(); 
  submitReview();
});

document.getElementById('userComment').addEventListener('keydown', function (e) {
  if (e.key === 'Enter') {
    e.preventDefault(); 
    submitReview();     
  }
});

function submitReview() {
  const name = document.getElementById('userName').value.trim();
  const comment = document.getElementById('userComment').value.trim();

  if (!name || !comment || selectedRating === 0) {
    alert("Lütfen tüm alanları doldurun ve puan verin.");
    return;
  }

  const now = new Date();
  const dateStr = now.toLocaleDateString('tr-TR', {
    year: 'numeric', month: 'long', day: 'numeric'
  });

  const reviewCard = document.createElement('div');
  reviewCard.classList.add('review-card');

  reviewCard.innerHTML = `
    <div class="review-header">
      <strong>${name}</strong>
    </div>
    <div class="review-rating">
      <div style="color: gold;">${'★'.repeat(selectedRating)}${'☆'.repeat(5 - selectedRating)}</div>
      <div class="review-date">${dateStr}</div>
    </div>
    <p>${comment}</p>
    <div class="review-footer">
      <p>Bu yorumu faydalı buldunuz mu?</p>
      <div class="feedback-buttons">
        <button onclick="alert('Teşekkürler!')">Evet</button>
        <button onclick="alert('Geri bildiriminiz için teşekkürler.')">Hayır</button>
      </div>
    </div>
  `;

  document.getElementById('reviewsContainer').prepend(reviewCard);

  document.getElementById('userName').value = '';
  document.getElementById('userComment').value = '';
  selectedRating = 0;
  document.querySelectorAll('.star').forEach(s => s.classList.remove('active'));
}


window.addEventListener('scroll', function () {
    const header = document.querySelector('.header');
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });






 
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        observer.unobserve(entry.target); 
      }
    });
  }, {
    threshold: 0.1
  });

  document.querySelectorAll('.animate-up').forEach(el => {
    observer.observe(el);
  });





  
 
 document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contactForm");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = this.name.value.trim();
    const email = this.email.value.trim();
    const phone = this.phone.value.trim();
    const department = this.department.value;
    const message = this.message.value.trim();

    const text = `Merhaba, ben ${name}%0AEmail: ${email}%0ATelefon: ${phone}%0ADepartman: ${department}%0AMesaj: ${message}`;
    const whatsappNumber = "908503086781";
    const url = `https://wa.me/${whatsappNumber}?text=${text}`;

    window.open(url, "_blank");
    this.reset(); 
  });
});

 const menuToggle = document.getElementById('menu-toggle');
const sidebar = document.getElementById("sidebar");
const closeBtn = document.getElementById("close-btn");
const overlay = document.getElementById('overlay');

let isSidebarOpen = false;

function openSidebar() {
  sidebar.style.left = "0";
  menuToggle.classList.add("active");
  overlay.classList.add("active");
  isSidebarOpen = true;
}

function closeSidebar() {
  sidebar.style.left = "-250px";
  menuToggle.classList.remove("active");
  overlay.classList.remove("active");
  isSidebarOpen = false;
}

menuToggle.addEventListener("click", (e) => {
  e.stopPropagation();
  if (isSidebarOpen) {
    closeSidebar();
  } else {
    openSidebar();
  }
});

closeBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  closeSidebar();
});

overlay.addEventListener("click", () => {
  closeSidebar();
});

document.addEventListener("click", (e) => {
  if (
    isSidebarOpen &&
    !sidebar.contains(e.target) &&
    !menuToggle.contains(e.target)
  ) {
    closeSidebar();
  }
});



 const openMessageBtn = document.getElementById("open-message-form");
  const messageForm = document.getElementById("message-form");

  openMessageBtn.addEventListener("click", () => {
    messageForm.style.display = messageForm.style.display === "block" ? "none" : "block";
  });


  document.addEventListener("click", function (e) {
    if (
      !messageForm.contains(e.target) &&
      !openMessageBtn.contains(e.target)
    ) {
      messageForm.style.display = "none";
    }
  });




