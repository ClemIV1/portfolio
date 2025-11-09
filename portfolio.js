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

// Mouse glow effect - Direct follow version
const mouseGlow = document.getElementById('mouseGlow');

function initMouseGlow() {
    if (!mouseGlow) {
        console.log('❌ Mouse glow element not found');
        return;
    }
    
    console.log('✅ Mouse glow effect loaded!');
    
    // Set initial state
    mouseGlow.style.opacity = '0';
    mouseGlow.style.display = 'block';
    
    // Direct follow mouse movement
    document.addEventListener('mousemove', (e) => {
        if (mouseGlow) {
            mouseGlow.style.left = e.clientX + 'px';
            mouseGlow.style.top = e.clientY + 'px';
            
            if (mouseGlow.style.opacity === '0') {
                mouseGlow.style.opacity = '0.8';
            }
        }
    });
    
    // Hide glow when mouse leaves window
    document.addEventListener('mouseleave', () => {
        if (mouseGlow) {
            mouseGlow.style.opacity = '0';
        }
    });
    
    // Show glow when mouse enters window
    document.addEventListener('mouseenter', () => {
        if (mouseGlow) {
            mouseGlow.style.opacity = '0.8';
        }
    });
    
    // Enhanced glow on interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .btn, .skill-item, .project-card, .contact-method, input, textarea');
    
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', () => {
            if (mouseGlow) {
                mouseGlow.classList.add('hover');
            }
        });
        
        element.addEventListener('mouseleave', () => {
            if (mouseGlow) {
                mouseGlow.classList.remove('hover');
            }
        });
    });
}

// Initialize immediately and on DOM ready
initMouseGlow();
document.addEventListener('DOMContentLoaded', initMouseGlow);



// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(10, 10, 10, 0.95)';
        navbar.style.boxShadow = '0 2px 20px rgba(255, 215, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(10, 10, 10, 0.9)';
        navbar.style.boxShadow = 'none';
    }
});

// Mobile menu toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
}

// Animated counter for stats
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-count'));
        const increment = target / 100;
        let current = 0;
        
        const updateCounter = () => {
            if (current < target) {
                current += increment;
                counter.textContent = Math.ceil(current);
                setTimeout(updateCounter, 20);
            } else {
                counter.textContent = target;
            }
        };
        
        updateCounter();
    });
}

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
            
            // Trigger counter animation for stats
            if (entry.target.classList.contains('stats')) {
                animateCounters();
            }
            
            // Add staggered animation for skills
            if (entry.target.classList.contains('skills-grid')) {
                const skills = entry.target.querySelectorAll('.skill-item');
                skills.forEach((skill, index) => {
                    setTimeout(() => {
                        skill.style.opacity = '0';
                        skill.style.transform = 'translateY(30px)';
                        skill.style.animation = `slideUpFade 0.6s ease ${index * 0.1}s forwards`;
                    }, 100);
                });
            }
            
            // Add staggered animation for project cards
            if (entry.target.classList.contains('projects-grid')) {
                const projects = entry.target.querySelectorAll('.project-card');
                projects.forEach((project, index) => {
                    setTimeout(() => {
                        project.style.opacity = '0';
                        project.style.transform = 'translateY(30px)';
                        project.style.animation = `slideUpFade 0.8s ease ${index * 0.2}s forwards`;
                    }, 100);
                });
            }
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.about-content, .stats, .skills-grid, .projects-grid, .contact-content').forEach(el => {
    observer.observe(el);
});

// Add CSS animations via JavaScript
const style = document.createElement('style');
style.textContent = `
    @keyframes slideUpFade {
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .skill-item, .project-card {
        opacity: 1;
        transform: translateY(0);
    }
`;
document.head.appendChild(style);

// Typing effect for hero title
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Advanced typewriter effect with erase and rewrite
function typewriterWithErase(element, texts, speed = 100, deleteSpeed = 50, delay = 2000) {
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    
    function type() {
        const currentText = texts[textIndex];
        
        if (isDeleting) {
            // Deleting characters
            element.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
            
            if (charIndex === 0) {
                isDeleting = false;
                textIndex = (textIndex + 1) % texts.length;
                setTimeout(type, 500); // Pause before typing next text
            } else {
                setTimeout(type, deleteSpeed);
            }
        } else {
            // Typing characters
            element.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
            
            if (charIndex === currentText.length) {
                isDeleting = true;
                setTimeout(type, delay); // Pause before deleting
            } else {
                setTimeout(type, speed);
            }
        }
    }
    
    type();
}

// Changing subtitle animation
function animateChangingText() {
    const changingText = document.querySelector('.changing-text');
    if (changingText) {
        const texts = JSON.parse(changingText.getAttribute('data-texts'));
        typewriterWithErase(changingText, texts, 80, 40, 2500);
    }
}

// Initialize typing effect when page loads
window.addEventListener('load', () => {
    const mainName = document.querySelector('.typewriter-text');
    if (mainName) {
        const text = mainName.getAttribute('data-text');
        setTimeout(() => {
            typeWriter(mainName, text, 120);
        }, 1000);
    }
    
    // Start changing text animation
    setTimeout(() => {
        animateChangingText();
    }, 3000);
});

// Parallax effect for floating shapes
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const shapes = document.querySelectorAll('.shape');
    
    shapes.forEach((shape, index) => {
        const speed = 0.5 + (index * 0.1);
        const yPos = -(scrolled * speed);
        shape.style.transform = `translateY(${yPos}px) rotate(${scrolled * 0.1}deg)`;
    });
});

// EmailJS Configuration
const EMAILJS_CONFIG = {
    PUBLIC_KEY: 'EHZ1fesYDqzGUUO-s', // Votre clé publique EmailJS
    SERVICE_ID: 'service_7awvu38', // Votre Service ID
    TEMPLATE_ID: 'template_0365948' // Votre Template ID
};

// Initialize EmailJS
function initEmailJS() {
    try {
        // Check if EmailJS library is loaded
        if (typeof emailjs === 'undefined') {
            console.log('⚠️ EmailJS library not loaded - using mailto fallback');
            return false;
        }
        
        // Check if configuration is valid
        if (!EMAILJS_CONFIG.PUBLIC_KEY || EMAILJS_CONFIG.PUBLIC_KEY === 'VOTRE_PUBLIC_KEY') {
            console.log('⚠️ EmailJS not configured - using mailto fallback');
            return false;
        }
        
        // Check if all required config is present
        if (!EMAILJS_CONFIG.SERVICE_ID || !EMAILJS_CONFIG.TEMPLATE_ID) {
            console.log('⚠️ EmailJS config incomplete - using mailto fallback');
            return false;
        }
        
        // Initialize EmailJS
        emailjs.init(EMAILJS_CONFIG.PUBLIC_KEY);
        console.log('✅ EmailJS initialized successfully with config:', {
            publicKey: EMAILJS_CONFIG.PUBLIC_KEY,
            serviceId: EMAILJS_CONFIG.SERVICE_ID,
            templateId: EMAILJS_CONFIG.TEMPLATE_ID
        });
        return true;
    } catch (error) {
        console.error('❌ EmailJS initialization error:', error);
        return false;
    }
}

// Form submission with EmailJS
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        if (!submitBtn) {
            console.error('❌ Submit button not found');
            showNotification('Erreur de formulaire. Veuillez recharger la page.', 'error');
            return;
        }
        const originalText = submitBtn.innerHTML;
        
        // Get form data
        const nameInput = contactForm.querySelector('input[name="name"]');
        const emailInput = contactForm.querySelector('input[name="email"]');
        const subjectInput = contactForm.querySelector('input[name="subject"]');
        const messageInput = contactForm.querySelector('textarea[name="message"]');
        
        // Check if all form elements exist
        if (!nameInput || !emailInput || !subjectInput || !messageInput) {
            console.error('❌ Form elements not found');
            showNotification('Erreur de formulaire. Veuillez recharger la page.', 'error');
            return;
        }
        
        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const subject = subjectInput.value.trim();
        const message = messageInput.value.trim();
        
        // Validation
        if (!name || !email || !subject || !message) {
            showNotification('Veuillez remplir tous les champs.', 'error');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showNotification('Veuillez entrer une adresse email valide.', 'error');
            return;
        }
        
        // Loading animation
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Envoi en cours...';
        submitBtn.disabled = true;
        
        try {
            const isEmailJSConfigured = initEmailJS();
            console.log('📧 EmailJS configured:', isEmailJSConfigured);
            
            if (isEmailJSConfigured) {
                // Use EmailJS - Simple template parameters
                const templateParams = {
                    from_name: name,
                    from_email: email,
                    subject: subject,
                    message: message,
                    reply_to: email
                };
                
                console.log('📨 Sending email with params:', templateParams);
                console.log('🔧 Using config:', EMAILJS_CONFIG);
                
                const response = await emailjs.send(
                    EMAILJS_CONFIG.SERVICE_ID, 
                    EMAILJS_CONFIG.TEMPLATE_ID, 
                    templateParams,
                    EMAILJS_CONFIG.PUBLIC_KEY
                );
                
                console.log('✅ EmailJS Response:', response);
                
                if (response.status === 200) {
                    submitBtn.innerHTML = '<i class="fas fa-check"></i> Message envoyé !';
                    submitBtn.style.background = '#4CAF50';
                    showNotification('Message envoyé avec succès !', 'success');
                } else {
                    throw new Error('Response status: ' + response.status);
                }
                
            } else {
                // Fallback to mailto
                console.log('📬 Using mailto fallback');
                const mailtoLink = `mailto:longyxabi64@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent('Nom: ' + name + '\nEmail: ' + email + '\n\nMessage:\n' + message)}`;
                window.open(mailtoLink);
                
                submitBtn.innerHTML = '<i class="fas fa-check"></i> Client email ouvert !';
                submitBtn.style.background = '#2196F3';
                showNotification('Client email ouvert - Veuillez envoyer manuellement', 'info');
            }
            
            // Reset form
            setTimeout(() => {
                contactForm.reset();
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                submitBtn.style.background = '';
            }, 3000);
            
        } catch (error) {
            console.error('❌ Erreur lors de l\'envoi:', error);
            console.error('❌ Error details:', {
                message: error.message,
                status: error.status,
                text: error.text,
                name: error.name
            });
            
            let errorMessage = 'Erreur lors de l\'envoi. ';
            
            if (error.status === 422) {
                errorMessage += 'Vérifiez votre template EmailJS.';
            } else if (error.status === 400) {
                errorMessage += 'Paramètres invalides.';
            } else if (error.status === 403) {
                errorMessage += 'Clé API invalide.';
            } else if (error.text) {
                errorMessage += error.text;
            } else {
                errorMessage += 'Veuillez réessayer.';
            }
            
            submitBtn.innerHTML = '<i class="fas fa-exclamation-triangle"></i> Erreur d\'envoi';
            submitBtn.style.background = '#f44336';
            showNotification(errorMessage, 'error');
            
            setTimeout(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                submitBtn.style.background = '';
            }, 3000);
        }
    });
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#2196F3'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        z-index: 10000;
        display: flex;
        align-items: center;
        gap: 0.5rem;
        font-family: 'Poppins', sans-serif;
        animation: slideInRight 0.3s ease;
        max-width: 350px;
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 5000);
}

// Add notification animations to CSS
const notificationStyle = document.createElement('style');
notificationStyle.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(notificationStyle);

// Add hover effect to buttons
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-3px) scale(1.05)';
    });
    
    btn.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Scroll indicator hide/show
window.addEventListener('scroll', () => {
    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (scrollIndicator) {
        if (window.scrollY > 100) {
            scrollIndicator.style.opacity = '0';
        } else {
            scrollIndicator.style.opacity = '1';
        }
    }
});

// Add ripple effect to clickable elements
function createRipple(event) {
    const button = event.currentTarget;
    const rect = button.getBoundingClientRect();
    const circle = document.createElement('span');
    const diameter = Math.max(button.clientWidth, button.clientHeight);
    const radius = diameter / 2;
    
    // Calculate position relative to the button, considering scroll position
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    
    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${x - radius}px`;
    circle.style.top = `${y - radius}px`;
    circle.classList.add('ripple');
    
    const ripple = button.getElementsByClassName('ripple')[0];
    if (ripple) {
        ripple.remove();
    }
    
    button.appendChild(circle);
}

// Add ripple CSS
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    .btn {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        transform: scale(0);
        animation: ripple 600ms linear;
        background-color: rgba(255, 255, 255, 0.3);
    }
    
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

// Apply ripple effect to buttons
document.querySelectorAll('.btn, .skill-item').forEach(btn => {
    btn.addEventListener('click', createRipple);
});

// Smooth reveal animations for sections
const revealElements = document.querySelectorAll('.section-title, .about-description, .contact-info');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '0';
            entry.target.style.transform = 'translateY(50px)';
            entry.target.style.animation = 'slideUpFade 1s ease forwards';
        }
    });
}, { threshold: 0.1 });

revealElements.forEach(el => {
    revealObserver.observe(el);
});

// Add subtle glow effect on hover for interactive elements
document.querySelectorAll('.project-card, .skill-item, .contact-method').forEach(element => {
    element.addEventListener('mouseenter', function() {
        this.style.boxShadow = '0 8px 25px rgba(255, 215, 0, 0.15), 0 0 20px rgba(255, 215, 0, 0.1)';
        this.style.transform = 'translateY(-5px)';
        this.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
    });
    
    element.addEventListener('mouseleave', function() {
        this.style.boxShadow = '';
        this.style.transform = '';
    });
});

// Performance optimization: Throttle scroll events
function throttle(func, wait) {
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

// Apply throttling to scroll-heavy functions
const throttledScrollHandler = throttle(() => {
    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(10, 10, 10, 0.95)';
        navbar.style.boxShadow = '0 2px 20px rgba(255, 215, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(10, 10, 10, 0.9)';
        navbar.style.boxShadow = 'none';
    }
    
    // Scroll indicator
    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (scrollIndicator) {
        if (window.scrollY > 100) {
            scrollIndicator.style.opacity = '0';
        } else {
            scrollIndicator.style.opacity = '1';
        }
    }
}, 16); // ~60fps

window.addEventListener('scroll', throttledScrollHandler);

// Glitch effect for text
function addGlitchEffect() {
    const glitchStyle = document.createElement('style');
    glitchStyle.textContent = `
        .glitch {
            animation: glitch 0.3s ease-in-out;
        }
        
        @keyframes glitch {
            0%, 100% {
                transform: translate(0);
                filter: hue-rotate(0deg);
            }
            10% {
                transform: translate(-2px, 2px);
                filter: hue-rotate(90deg);
            }
            20% {
                transform: translate(-3px, 0px);
                filter: hue-rotate(180deg);
            }
            30% {
                transform: translate(3px, 2px);
                filter: hue-rotate(270deg);
            }
            40% {
                transform: translate(-1px, -1px);
                filter: hue-rotate(360deg);
            }
            50% {
                transform: translate(2px, -2px);
                filter: hue-rotate(45deg);
            }
            60% {
                transform: translate(-3px, 1px);
                filter: hue-rotate(135deg);
            }
            70% {
                transform: translate(0px, 2px);
                filter: hue-rotate(225deg);
            }
            80% {
                transform: translate(-2px, -1px);
                filter: hue-rotate(315deg);
            }
            90% {
                transform: translate(2px, 1px);
                filter: hue-rotate(0deg);
            }
        }
    `;
    document.head.appendChild(glitchStyle);
}

// Random glitch effect on name
function triggerRandomGlitch() {
    const name = document.querySelector('.main-name');
    if (name && Math.random() < 0.3) {
        name.classList.add('glitch');
        setTimeout(() => {
            name.classList.remove('glitch');
        }, 300);
    }
}

// Matrix rain effect
function createMatrixRain() {
    const matrixContainer = document.createElement('div');
    matrixContainer.className = 'matrix-rain';
    document.body.appendChild(matrixContainer);
    
    const matrixStyle = document.createElement('style');
    matrixStyle.textContent = `
        .matrix-rain {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: 1;
            opacity: 0.1;
        }
        
        .matrix-char {
            position: absolute;
            font-family: 'Courier New', monospace;
            font-size: 14px;
            color: var(--primary-color);
            animation: matrix-fall linear infinite;
        }
        
        @keyframes matrix-fall {
            0% {
                opacity: 1;
                transform: translateY(-100vh);
            }
            100% {
                opacity: 0;
                transform: translateY(100vh);
            }
        }
    `;
    document.head.appendChild(matrixStyle);
    
    function createChar() {
        const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲンabcdefghijklmnopqrstuvwxyz';
        const char = chars[Math.floor(Math.random() * chars.length)];
        
        const charElement = document.createElement('div');
        charElement.className = 'matrix-char';
        charElement.textContent = char;
        charElement.style.left = Math.random() * 100 + '%';
        charElement.style.animationDuration = (Math.random() * 3 + 2) + 's';
        charElement.style.fontSize = (Math.random() * 10 + 10) + 'px';
        
        matrixContainer.appendChild(charElement);
        
        setTimeout(() => {
            charElement.remove();
        }, 5000);
    }
    
    // Create characters periodically
    setInterval(createChar, 100);
}

// Add loading screen
window.addEventListener('load', () => {
    // Add glitch effect
    addGlitchEffect();
    
    // Start matrix rain (subtle effect)
    createMatrixRain();
    
    // Random glitch on name every 10 seconds
    setInterval(triggerRandomGlitch, 10000);
    
    // Hide any loading screens
    const loader = document.querySelector('.loader');
    if (loader) {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.remove();
        }, 500);
    }
    
    // Start main animations
    document.body.classList.add('loaded');
});