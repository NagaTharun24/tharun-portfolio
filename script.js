// ========================================
// PORTFOLIO WEBSITE JAVASCRIPT
// ========================================

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Scroll to specific section
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// ========================================
// MODAL FUNCTIONS
// ========================================

const modal = document.getElementById('contactModal');

// Open Contact Modal when Profile Image is clicked
function openContactModal() {
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    // Trigger animation
    const modalContent = modal.querySelector('.modal-content');
    modalContent.style.animation = 'none';
    setTimeout(() => {
        modalContent.style.animation = 'slideUp 0.4s ease';
    }, 10);
}

// Close Modal
function closeContactModal() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Close Modal when clicking outside
window.addEventListener('click', function(event) {
    if (event.target === modal) {
        closeContactModal();
    }
});

// Close Modal when pressing Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape' && modal.style.display === 'block') {
        closeContactModal();
    }
});

// ========================================
// RESUME DOWNLOAD
// ========================================

function openResume() {
    // You can replace this with your actual resume file path
    alert('Resume download feature:\n\nTo enable resume download:\n1. Add your resume PDF to the project folder\n2. Replace the file path in the openResume() function\n3. Example: window.open("assets/resume/Tharun_Resume.pdf", "_blank");');
    
    // Uncomment the line below when you have your resume file
    // window.open('assets/resume/Tharun_Resume.pdf', '_blank');
}

// ========================================
// NAVBAR MOBILE MENU
// ========================================

const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', function() {
        navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
        hamburger.classList.toggle('active');
    });

    // Close menu when a link is clicked
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function() {
            navMenu.style.display = 'none';
            hamburger.classList.remove('active');
        });
    });
}

// ========================================
// SCROLL ANIMATIONS
// ========================================

// Intersection Observer for fade-in animations on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.8s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all section elements
document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
});

// ========================================
// NAVBAR SCROLL EFFECT
// ========================================

const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    // Change navbar background on scroll
    if (currentScroll > 50) {
        navbar.style.boxShadow = '0 6px 20px rgba(30, 58, 95, 0.2)';
    } else {
        navbar.style.boxShadow = '0 4px 15px rgba(30, 58, 95, 0.1)';
    }

    lastScroll = currentScroll;
});

// ========================================
// SKILL PROGRESS ANIMATION
// ========================================

const skillCards = document.querySelectorAll('.skill-card');
let skillsAnimated = false;

const skillObserver = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting && !skillsAnimated) {
            animateSkills();
            skillsAnimated = true;
        }
    });
}, { threshold: 0.5 });

// Observe skills section
const skillsSection = document.querySelector('.skills');
if (skillsSection) {
    skillObserver.observe(skillsSection);
}

function animateSkills() {
    document.querySelectorAll('.progress').forEach(progress => {
        const width = progress.style.width;
        progress.style.width = '0';
        setTimeout(() => {
            progress.style.animation = 'fillProgress 1.5s ease forwards';
            progress.style.width = width;
        }, 100);
    });
}

// ========================================
// COUNTER ANIMATION FOR STATS
// ========================================

function animateCounter(element, target, duration = 2000) {
    let current = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// ========================================
// ACTIVE NAV LINK ON SCROLL
// ========================================

window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// ========================================
// CARD HOVER EFFECTS
// ========================================

document.querySelectorAll('.about-item, .education-card, .cert-card, .achievement-card, .project-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-5px) scale(1.02)';
        this.style.transition = 'all 0.3s ease';
    });

    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// ========================================
// MOBILE RESPONSIVE ADJUSTMENTS
// ========================================

function handleResize() {
    if (window.innerWidth <= 768) {
        // Mobile adjustments
        document.querySelectorAll('.timeline-content').forEach(content => {
            content.style.marginLeft = '0';
            content.style.marginTop = '30px';
        });
    }
}

window.addEventListener('resize', handleResize);
handleResize(); // Call on page load

// ========================================
// PAGE LOAD ANIMATION
// ========================================

window.addEventListener('load', () => {
    // Trigger animations on page load
    document.body.style.opacity = '1';

    // Animate hero section on load
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        heroContent.style.animation = 'slideInLeft 0.8s ease';
    }

    const heroImage = document.querySelector('.hero-image');
    if (heroImage) {
        heroImage.style.animation = 'slideInRight 0.8s ease';
    }
});

// ========================================
// SMOOTH PAGE TRANSITIONS
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    // Fade in on page load
    const fadeElements = document.querySelectorAll('section, .navbar, .footer');
    fadeElements.forEach((element, index) => {
        element.style.animation = `fadeIn 0.8s ease ${index * 0.1}s forwards`;
        element.style.opacity = '0';
    });
});

// ========================================
// INTERSECTION OBSERVER FOR LAZY LOADING
// ========================================

const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src || img.src;
            img.classList.add('loaded');
            observer.unobserve(img);
        }
    });
}, {
    rootMargin: '50px'
});

document.querySelectorAll('img[data-src]').forEach(img => {
    imageObserver.observe(img);
});

// ========================================
// SOCIAL MEDIA LINKS
// ========================================

// LinkedIn redirect
document.querySelectorAll('a[href*="linkedin"]').forEach(link => {
    link.addEventListener('click', function(e) {
        if (this.target !== '_blank') {
            e.preventDefault();
            window.open(this.href, '_blank');
        }
    });
});

// GitHub redirect
document.querySelectorAll('a[href*="github"]').forEach(link => {
    link.addEventListener('click', function(e) {
        if (this.target !== '_blank') {
            e.preventDefault();
            window.open(this.href, '_blank');
        }
    });
});

// ========================================
// PRINT RESUME
// ========================================

function printResume() {
    window.print();
}

// ========================================
// FORM VALIDATION (if contact form is added)
// ========================================

function validateForm(formData) {
    const errors = [];

    if (!formData.name || formData.name.trim() === '') {
        errors.push('Name is required');
    }

    if (!formData.email || !isValidEmail(formData.email)) {
        errors.push('Valid email is required');
    }

    if (!formData.message || formData.message.trim() === '') {
        errors.push('Message is required');
    }

    return errors;
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// ========================================
// PERFORMANCE OPTIMIZATION
// ========================================

// Debounce function for scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ========================================
// ACCESSIBILITY ENHANCEMENTS
// ========================================

// Add keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-nav');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-nav');
});

// ========================================
// CONSOLE LOGGING (for development)
// ========================================

console.log('%cWelcome to Tharun Bandi\'s Portfolio', 'color: #1E3A5F; font-size: 20px; font-weight: bold;');
console.log('%cPowered by HTML5, CSS3, and JavaScript', 'color: #3A68B5; font-size: 14px;');
console.log('%cFor contact: tharun252525@gmail.com', 'color: #27ae60; font-size: 12px;');