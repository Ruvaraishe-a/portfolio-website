/* ===============================
   MOBILE NAVIGATION TOGGLE
================================== */
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});


/* ===============================
   NAVBAR BACKGROUND ON SCROLL
================================== */
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});


/* ===============================
   TYPING EFFECT IN HERO SECTION
================================== */
const typingText = document.getElementById('typing-text');
const words = ['Web Developer', 'Software Developer', 'UI/UX Enthusiast', 'Problem Solver'];
let wordIndex = 0;
let charIndex = 0;
const typingDelay = 150;
const erasingDelay = 100;
const newWordDelay = 1500;

function type() {
    if (charIndex < words[wordIndex].length) {
        typingText.textContent += words[wordIndex].charAt(charIndex);
        charIndex++;
        setTimeout(type, typingDelay);
    } else {
        setTimeout(erase, newWordDelay);
    }
}

function erase() {
    if (charIndex > 0) {
        typingText.textContent = words[wordIndex].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(erase, erasingDelay);
    } else {
        wordIndex = (wordIndex + 1) % words.length;
        setTimeout(type, typingDelay);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    if (words.length) setTimeout(type, newWordDelay);
});


/* ===============================
   SKILL CIRCLE ANIMATION (FIXED)
================================== */
const skillCircles = document.querySelectorAll('.skill-circle');

function isInViewport(el) {
    const rect = el.getBoundingClientRect();
    return rect.top < window.innerHeight - 100 && rect.bottom > 0;
}

function animateCirclesOnScroll() {
    skillCircles.forEach(circle => {
        if (isInViewport(circle) && !circle.classList.contains('animated')) {
            const percent = circle.getAttribute('data-level');
            const progress = circle.querySelectorAll('circle')[1];
            const skillPercent = circle.querySelector('.skill-percent');
            
            // Animate circle fill
            const offset = 283 - (283 * percent) / 100;
            progress.style.transition = 'stroke-dashoffset 1.5s ease-out';
            progress.style.transform = 'rotate(-90deg) scaleX(-1)';
            progress.style.strokeDashoffset = offset;
            
            skillPercent.textContent = percent + '%';
            
            circle.classList.add('animated'); // Prevent reanimation
        }
    });
}

// Run animation when scrolled into view
window.addEventListener('scroll', animateCirclesOnScroll);
document.addEventListener('DOMContentLoaded', animateCirclesOnScroll);


/* ===============================
   SCROLL ANIMATION (DATA-ANIMATE)
================================== */
const animatedElements = document.querySelectorAll('[data-animate]');
let ticking = false;

function animateOnScroll() {
    animatedElements.forEach(el => {
        if (isInViewport(el)) {
            el.classList.add('in-view');
        } else {
            el.classList.remove('in-view');
        }
    });
    ticking = false;
}

function onScroll() {
    if (!ticking) {
        window.requestAnimationFrame(animateOnScroll);
        ticking = true;
    }
}

document.addEventListener('DOMContentLoaded', animateOnScroll);
window.addEventListener('scroll', onScroll);
window.addEventListener('resize', onScroll);


/* ===============================
   CONTACT FORM HANDLER
================================== 
const contactForm = document.querySelector('.contact-form');
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = contactForm.querySelector('input[type="text"]').value;
    const email = contactForm.querySelector('input[type="email"]').value;
    const subject = contactForm.querySelectorAll('input[type="text"]')[1].value;
    const message = contactForm.querySelector('textarea').value;

    alert(`Thank you for your message, ${name}! I'll get back to you soon.`);
    contactForm.reset();
});*/


/* ===============================
   SMOOTH SCROLLING FOR NAV LINKS
================================== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
        e.preventDefault();
        const targetId = anchor.getAttribute('href');
        if (targetId === '#') return;

        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 70,
                behavior: 'smooth'
            });
        }
    });
});

const form = document.querySelector('.contact-form');
const status = document.getElementById('form-status');
const submitBtn = form.querySelector('button[type="submit"]');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  // disable UI
  submitBtn.disabled = true;
  const oldBtnText = submitBtn.textContent;
  submitBtn.textContent = 'Sending...';

  const data = new FormData(form);

  try {
    const response = await fetch(form.action, {
      method: form.method, // POST
      body: data,
      headers: { 'Accept': 'application/json' }
    });

    if (response.ok) {
      // success
      status.textContent = "✅ Message sent successfully!";
      status.style.color = "green";
      form.reset();
    } else {
      // try to parse JSON errors
      let errText = 'Something went wrong. Please try again.';
      try {
        const errData = await response.json();
        if (errData && errData.error) errText = errData.error;
        if (errData && errData.errors && Array.isArray(errData.errors)) {
          errText = errData.errors.map(e => e.message || e).join(', ');
        }
      } catch (_) { /* ignore JSON parse error */ }

      status.textContent = `❌ ${errText}`;
      status.style.color = "red";
    }
  } catch (error) {
    status.textContent = "⚠️ Network error. Please try again later.";
    status.style.color = "red";
    console.error('Form submit failed:', error);
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = oldBtnText;
  }
});


