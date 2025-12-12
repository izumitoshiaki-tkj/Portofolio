// Basic interactive logic: projects renderer, simple scroll reveal, contact mailto, mobile menu

document.addEventListener('DOMContentLoaded', () => {
  // Projects array (kept intact)
  const projects = [
    {
      id: 1,
      title: 'Student Management',
      desc: 'Backend service handling order processing, inventory syncing, and payment gateway integration.',
      img: 'assets/project1.jpg',
      repo: 'https://github.com/izumitoshiaki-tkj/student-management'
    },
    {
      id: 2,
      title: 'Real-time Chat API',
      desc: 'WebSocket-based messaging backend with rate limiting, Redis pub/sub, and JWT authentication.',
      img: 'assets/project2.jpg',
      repo: 'https://github.com/yourusername/realtime-chat-api'
    },
    {
      id: 3,
      title: 'Finance Analytics API',
      desc: 'Event ingestion pipeline with queue workers, aggregation jobs, and PostgreSQL time-series storage.',
      img: 'assets/project3.jpg',
      repo: 'https://github.com/yourusername/finance-analytics-api'
    },
    {
      id: 4,
      title: 'URL Shortener Service',
      desc: 'Distributed URL shortener with rate limit, caching layer, and click tracking dashboard.',
      img: 'assets/project4.jpg',
      repo: 'https://github.com/yourusername/url-shortener'
    },
    {
      id: 5,
      title: 'Authentication & Identity Server',
      desc: 'Full OAuth2 + JWT identity management system with refresh tokens and session revocation.',
      img: 'assets/project5.jpg',
      repo: 'https://github.com/yourusername/identity-server'
    },
    {
      id: 6,
      title: 'Monitoring & Logs Collector',
      desc: 'Centralized log collector API with log storage, filters, and search queries.',
      img: 'assets/project6.jpg',
      repo: 'https://github.com/yourusername/logs-collector'
    }
  ];

// 3D hover tilt effect
document.querySelectorAll(".project-card").forEach(card => {
  card.addEventListener("mousemove", (e) => {
    let rect = card.getBoundingClientRect();
    let x = e.clientX - rect.left;
    let y = e.clientY - rect.top;

    let centerX = rect.width / 2;
    let centerY = rect.height / 2;

    let rotateX = -(y - centerY) / 25;
    let rotateY = (x - centerX) / 25;

    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.06)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "rotateX(0) rotateY(0) scale(1)";
  });
});


  // Render projects only if an element with id "projects-grid" exists.
  const projectsGridById = document.getElementById('projects-grid');
  const projectGridByClass = document.querySelector('.project-grid');

  function renderProjects(targetEl) {
    if (!targetEl) return;
    targetEl.innerHTML = '';
    projects.forEach(p => {
      const card = document.createElement('div');
      card.className = 'project-card';

      // Build inner HTML
      card.innerHTML = `
        <img src="${p.img}" alt="${escapeHtml(p.title)}">
        <h3>${escapeHtml(p.title)}</h3>
        <p>${escapeHtml(p.desc)}</p>
        <div style="margin-top:auto;">
          <a class="btn small outline" href="${p.repo}" target="_blank" rel="noopener">Repo</a>
          <a class="btn small" href="#contact" style="margin-left:8px">Hire me</a>
        </div>
      `;
      targetEl.appendChild(card);
    });
  }

  // If page author added an element with id 'projects-grid' we'll render into it,
  // otherwise we leave existing static HTML (.project-grid) untouched.
  if (projectsGridById) {
    renderProjects(projectsGridById);
  } else if (projectGridByClass && projectGridByClass.children.length === 0) {
    // if project-grid exists but empty, render into it
    renderProjects(projectGridByClass);
  }

  // Simple scroll reveal
  const revealItems = document.querySelectorAll('.section-title, .hero-left, .card-profile, .skill-card, .project-card, .about');
  revealItems.forEach(el => {
    el.style.transition = 'all 650ms cubic-bezier(.2,.9,.2,1)';
    el.style.transform = 'translateY(18px)';
    el.style.opacity = 0;
  });

  function scrollReveal() {
    revealItems.forEach(item => {
      const rect = item.getBoundingClientRect();
      if (rect.top < window.innerHeight - 80) {
        item.style.transform = 'none';
        item.style.opacity = 1;
      }
    });
  }
  scrollReveal();
  window.addEventListener('scroll', throttle(scrollReveal, 150));

  // MOBILE MENU (NEW)
const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("open");
  menuBtn.classList.toggle("active");
});

// close menu on link click
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuBtn.classList.remove("active");
  });
});


  // Contact form using mailto (demo)
  const contactForm = document.querySelector('.contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      const name = contactForm.querySelector('input[type="text"]')?.value.trim() || 'Anonymous';
      const email = contactForm.querySelector('input[type="email"]')?.value.trim() || '';
      const message = contactForm.querySelector('textarea')?.value.trim() || '';
      const subject = encodeURIComponent(`Contact from ${name} — Portfolio`);
      const body = encodeURIComponent(`${message}\n\nFrom: ${name} (${email})`);
      window.location.href = `mailto:youremail@example.com?subject=${subject}&body=${body}`;
    });
  }

  // Set footer year if element with id 'year' exists
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

const footerYear = document.getElementById("footer-year");
if (footerYear) footerYear.textContent = new Date().getFullYear();


  // small helpers
  function throttle(fn, wait) {
    let time = Date.now();
    return function() {
      if ((time + wait - Date.now()) < 0) {
        fn();
        time = Date.now();
      }
    };
  }

  // escape minimal HTML to avoid accidental injection
  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, function(m) {
      return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]);
    });
  }

}); // DOMContentLoaded end
