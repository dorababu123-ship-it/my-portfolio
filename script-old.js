// Advanced Visual Effects System
function createAdvancedVisuals() {
    // Create dynamic gradient orbs
    function createGradientOrb() {
        const orb = document.createElement('div');
        const size = Math.random() * 300 + 100;
        const hue = Math.random() * 360;
        
        orb.style.cssText = `
            position: fixed;
            width: ${size}px;
            height: ${size}px;
            border-radius: 50%;
            background: radial-gradient(circle, 
                hsla(${hue}, 70%, 60%, 0.3) 0%, 
                hsla(${hue}, 70%, 60%, 0.1) 40%, 
                transparent 70%);
            pointer-events: none;
            z-index: -1;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: float-orb ${Math.random() * 30 + 20}s ease-in-out infinite;
            filter: blur(20px);
        `;
        
        document.body.appendChild(orb);
        
        setTimeout(() => orb.remove(), 50000);
    }
    
    // Create gradient orbs periodically
    setInterval(createGradientOrb, 3000);
    
    // Initial orbs
    for (let i = 0; i < 3; i++) {
        setTimeout(createGradientOrb, i * 1000);
    }
    
    // Mouse trail effect
    let mouseTrail = [];
    const maxTrailLength = 15;
    
    document.addEventListener('mousemove', (e) => {
        const trail = document.createElement('div');
        trail.style.cssText = `
            position: fixed;
            width: 8px;
            height: 8px;
            background: radial-gradient(circle, 
                rgba(255, 255, 255, 0.8) 0%, 
                rgba(102, 126, 234, 0.6) 50%, 
                transparent 70%);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            left: ${e.clientX}px;
            top: ${e.clientY}px;
            transform: translate(-50%, -50%);
            animation: trail-fade 1s ease-out forwards;
        `;
        
        document.body.appendChild(trail);
        mouseTrail.push(trail);
        
        if (mouseTrail.length > maxTrailLength) {
            const oldTrail = mouseTrail.shift();
            setTimeout(() => oldTrail.remove(), 1000);
        }
    });
    
    // Add trail animation
    const trailStyle = document.createElement('style');
    trailStyle.textContent = `
        @keyframes trail-fade {
            0% {
                opacity: 1;
                transform: translate(-50%, -50%) scale(1);
            }
            100% {
                opacity: 0;
                transform: translate(-50%, -50%) scale(0.3);
            }
        }
        
        @keyframes float-orb {
            0%, 100% {
                transform: translate(0, 0) scale(1);
                opacity: 0.3;
            }
            25% {
                transform: translate(50px, -30px) scale(1.1);
                opacity: 0.5;
            }
            50% {
                transform: translate(-30px, 50px) scale(0.9);
                opacity: 0.4;
            }
            75% {
                transform: translate(-50px, -50px) scale(1.05);
                opacity: 0.6;
            }
        }
    `;
    document.head.appendChild(trailStyle);
}

// Aurora Background Effect
function createAuroraBackground() {
    const auroraContainer = document.createElement('div');
    auroraContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: -2;
        overflow: hidden;
    `;
    document.body.appendChild(auroraContainer);
    
    // Create multiple aurora layers
    for (let i = 0; i < 4; i++) {
        const aurora = document.createElement('div');
        const hue = i * 90 + 180; // Different colors for each layer
        aurora.style.cssText = `
            position: absolute;
            width: 150%;
            height: 150%;
            top: -25%;
            left: -25%;
            background: linear-gradient(45deg,
                transparent 30%,
                hsla(${hue}, 70%, 50%, 0.1) 40%,
                hsla(${hue + 30}, 70%, 60%, 0.2) 50%,
                hsla(${hue + 60}, 70%, 50%, 0.1) 60%,
                transparent 70%);
            animation: aurora-wave ${20 + i * 5}s ease-in-out infinite;
            transform-origin: center;
            filter: blur(40px);
        `;
        auroraContainer.appendChild(aurora);
    }
    
    // Add aurora animation
    const auroraStyle = document.createElement('style');
    auroraStyle.textContent = `
        @keyframes aurora-wave {
            0%, 100% {
                transform: rotate(0deg) scale(1);
                opacity: 0.3;
            }
            25% {
                transform: rotate(90deg) scale(1.1);
                opacity: 0.5;
            }
            50% {
                transform: rotate(180deg) scale(0.9);
                opacity: 0.4;
            }
            75% {
                transform: rotate(270deg) scale(1.05);
                opacity: 0.6;
            }
        }
    `;
    document.head.appendChild(auroraStyle);
}

// Enhanced Floating Particles with Variety
function createFloatingParticles() {
    const particlesContainer = document.createElement('div');
    particlesContainer.className = 'particles-container';
    particlesContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: -1;
        overflow: hidden;
    `;
    document.body.appendChild(particlesContainer);

    // Create variety of particles
    for (let i = 0; i < 80; i++) {
        const particle = document.createElement('div');
        const particleType = Math.random();
        const size = Math.random() * 6 + 1;
        const hue = Math.random() * 60 + 200; // Blue to purple range
        
        let particleStyle = `
            position: absolute;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: float-particle ${Math.random() * 25 + 15}s linear infinite;
        `;
        
        if (particleType < 0.4) {
            // Circle particles
            particleStyle += `
                width: ${size}px;
                height: ${size}px;
                background: radial-gradient(circle, 
                    hsla(${hue}, 70%, 70%, 0.8) 0%, 
                    hsla(${hue}, 70%, 60%, 0.3) 100%);
                border-radius: 50%;
                box-shadow: 0 0 ${size * 2}px hsla(${hue}, 70%, 60%, 0.4);
            `;
        } else if (particleType < 0.7) {
            // Diamond particles
            particleStyle += `
                width: 0;
                height: 0;
                border-left: ${size/2}px solid transparent;
                border-right: ${size/2}px solid transparent;
                border-bottom: ${size}px solid hsla(${hue}, 70%, 60%, 0.6);
                transform: rotate(45deg);
            `;
        } else {
            // Star particles
            particleStyle += `
                width: ${size * 2}px;
                height: ${size * 2}px;
                background: hsla(${hue}, 70%, 70%, 0.7);
                clip-path: polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%);
            `;
        }
        
        particle.style.cssText = particleStyle;
        particlesContainer.appendChild(particle);
    }

    const style = document.createElement('style');
    style.textContent = `
        @keyframes float-particle {
            0% {
                transform: translateY(100vh) translateX(0);
                opacity: 0;
            }
            10% {
                opacity: 1;
            }
            90% {
                opacity: 1;
            }
            100% {
                transform: translateY(-100vh) translateX(${Math.random() * 200 - 100}px);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// Enhanced Navbar Scroll Effect with Dynamic Backgrounds
const navbar = document.querySelector('.navbar');
const hero = document.querySelector('.hero');
const about = document.querySelector('.about');
const projects = document.querySelector('.projects');
const contact = document.querySelector('.contact');
let lastScrollY = window.scrollY;

// Background color configurations
const backgrounds = {
    hero: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    about: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
    projects: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
    contact: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
};

function updateBackgrounds() {
    const scrollY = window.scrollY;
    const windowHeight = window.innerHeight;
    
    // Calculate which section is most visible
    const sections = [
        { element: hero, name: 'hero' },
        { element: about, name: 'about' },
        { element: projects, name: 'projects' },
        { element: contact, name: 'contact' }
    ];
    
    let currentSection = 'hero';
    let maxVisibility = 0;
    
    sections.forEach(section => {
        if (section.element) {
            const rect = section.element.getBoundingClientRect();
            const visibility = Math.max(0, Math.min(rect.bottom, windowHeight) - Math.max(rect.top, 0));
            
            if (visibility > maxVisibility) {
                maxVisibility = visibility;
                currentSection = section.name;
            }
        }
    });
    
    // Apply smooth background transitions
    document.body.style.background = backgrounds[currentSection];
    document.body.style.transition = 'background 1s ease';
}

window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;
    
    if (currentScrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    updateBackgrounds();
    lastScrollY = currentScrollY;
});

// Initial background setup
updateBackgrounds();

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

// Dark Mode Toggle
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const body = document.body;

// Check for saved theme preference
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    body.classList.add('dark-mode');
    themeIcon.classList.remove('fa-moon');
    themeIcon.classList.add('fa-sun');
}

themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    
    if (body.classList.contains('dark-mode')) {
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
        localStorage.setItem('theme', 'dark');
    } else {
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
        localStorage.setItem('theme', 'light');
    }
});

// Mobile Navigation Toggle
const mobileMenu = document.getElementById('mobile-menu');
const navMenu = document.querySelector('.nav-menu');

mobileMenu.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth scrolling for navigation links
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

// Navbar background on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    }
});

// Contact Form Handling
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(this);
    const name = formData.get('name');
    const email = formData.get('email');
    const subject = formData.get('subject');
    const message = formData.get('message');
    
    // Basic validation
    if (!name || !email || !subject || !message) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }
    
    // Simulate form submission (in real app, this would send to a server)
    showNotification('Message sent successfully! I\'ll get back to you soon.', 'success');
    
    // Reset form
    this.reset();
});

// Notification System
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 8px;
        color: white;
        font-weight: 500;
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
    `;
    
    // Set background color based on type
    switch(type) {
        case 'success':
            notification.style.background = '#27ae60';
            break;
        case 'error':
            notification.style.background = '#e74c3c';
            break;
        default:
            notification.style.background = '#3498db';
    }
    
    // Add to page
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 5 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 5000);
}

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.project-card, .about-text, .contact-info, .contact-form');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Typing effect for hero title
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Initialize typing effect when page loads
window.addEventListener('load', () => {
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const originalText = heroTitle.textContent;
        setTimeout(() => {
            typeWriter(heroTitle, originalText, 80);
        }, 500);
    }
});

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Add hover effect to project cards
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-15px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Active navigation link highlighting
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    createAdvancedVisuals();
    createAuroraBackground();
    createFloatingParticles();
    
    // Apply visual enhancements to elements
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        heroTitle.classList.add('glow-text', 'floating');
    }
    
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach((card, index) => {
        card.classList.add('animated-border', 'enhanced-hover', 'shimmer');
        card.style.animationDelay = `${index * 0.1}s`;
    });
    
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.classList.add('enhanced-hover', 'pulse');
    });
    
    const profileImg = document.querySelector('.profile-img');
    if (profileImg) {
        profileImg.classList.add('floating', 'enhanced-hover');
    }
    
    // Add entrance animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                
                // Add staggered animation to child elements
                const children = entry.target.querySelectorAll('.project-card, .skill-card, h2, p');
                children.forEach((child, index) => {
                    setTimeout(() => {
                        child.style.opacity = '1';
                        child.style.transform = 'translateY(0)';
                    }, index * 100);
                });
            }
        });
    }, observerOptions);
    
    // Observe all sections and cards
    document.querySelectorAll('section, .project-card, .skill-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
    
    // Add interactive click effects
    document.addEventListener('click', (e) => {
        createClickEffect(e.clientX, e.clientY);
    });
});

// Click ripple effect
function createClickEffect(x, y) {
    const ripple = document.createElement('div');
    ripple.style.cssText = `
        position: fixed;
        width: 20px;
        height: 20px;
        background: radial-gradient(circle, 
            rgba(255, 255, 255, 0.8) 0%, 
            rgba(102, 126, 234, 0.4) 50%, 
            transparent 70%);
        border-radius: 50%;
        pointer-events: none;
        z-index: 10000;
        left: ${x}px;
        top: ${y}px;
        transform: translate(-50%, -50%);
        animation: ripple-expand 0.6s ease-out forwards;
    `;
    
    document.body.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
    
    // Add ripple animation if not exists
    if (!document.querySelector('#ripple-style')) {
        const rippleStyle = document.createElement('style');
        rippleStyle.id = 'ripple-style';
        rippleStyle.textContent = `
            @keyframes ripple-expand {
                0% {
                    width: 20px;
                    height: 20px;
                    opacity: 1;
                }
                100% {
                    width: 100px;
                    height: 100px;
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(rippleStyle);
    }
}

// Add active link styling
const style = document.createElement('style');
style.textContent = `
    .nav-link.active {
        color: #fff !important;
        background: rgba(255, 255, 255, 0.1);
    }
    .nav-link.active::after {
        width: 100% !important;
    }
`;
document.head.appendChild(style);

// Preloader
window.addEventListener('load', () => {
    const preloader = document.createElement('div');
    preloader.className = 'preloader';
    preloader.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: white;
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 9999;
        transition: opacity 0.5s ease;
    `;
    
    const spinner = document.createElement('div');
    spinner.style.cssText = `
        width: 50px;
        height: 50px;
        border: 3px solid #f3f3f3;
        border-top: 3px solid #3498db;
        border-radius: 50%;
        animation: spin 1s linear infinite;
    `;
    
    preloader.appendChild(spinner);
    document.body.appendChild(preloader);
    
    // Add spinner animation
    const spinnerStyle = document.createElement('style');
    spinnerStyle.textContent = `
        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
    `;
    document.head.appendChild(spinnerStyle);
    
    // Remove preloader after page loads
    setTimeout(() => {
        preloader.style.opacity = '0';
        setTimeout(() => {
            preloader.remove();
        }, 500);
    }, 1000);
});

// Console welcome message
console.log('%c Welcome to My Portfolio! ', 'background: #3498db; color: white; font-size: 20px; padding: 10px; border-radius: 5px;');
console.log('%c Built with HTML, CSS, and JavaScript ', 'background: #2c3e50; color: white; font-size: 14px; padding: 8px; border-radius: 3px;');
