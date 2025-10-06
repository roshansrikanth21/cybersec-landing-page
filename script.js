// Main JavaScript file
document.addEventListener('DOMContentLoaded', function() {
    console.log('Cybersecurity Landing Page Loaded!');
    
    // Initialize password strength checker
    initPasswordChecker();
    
    // Add smooth scrolling for navigation
    initSmoothScrolling();
    
    // Add intersection observer for animations
    initScrollAnimations();
});

// Smooth scrolling function
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Initialize smooth scrolling for navigation links
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            scrollToSection(targetId);
        });
    });
}

// Password strength checker
function initPasswordChecker() {
    const passwordInput = document.getElementById('password-input');
    const strengthBar = document.getElementById('strength-bar');
    const strengthText = document.getElementById('strength-text');
    
    if (!passwordInput || !strengthBar || !strengthText) return;
    
    passwordInput.addEventListener('input', function() {
        const password = this.value;
        const strength = calculatePasswordStrength(password);
        updateStrengthIndicator(strength, strengthBar, strengthText);
    });
}

function calculatePasswordStrength(password) {
    let score = 0;
    let feedback = [];
    
    if (password.length === 0) {
        return { score: 0, level: 'none', feedback: ['Enter a password to check its strength'] };
    }
    
    // Length check
    if (password.length >= 8) score += 1;
    else feedback.push('Use at least 8 characters');
    
    if (password.length >= 12) score += 1;
    else if (password.length >= 8) feedback.push('Consider using 12+ characters');
    
    // Character variety checks
    if (/[a-z]/.test(password)) score += 1;
    else feedback.push('Add lowercase letters');
    
    if (/[A-Z]/.test(password)) score += 1;
    else feedback.push('Add uppercase letters');
    
    if (/[0-9]/.test(password)) score += 1;
    else feedback.push('Add numbers');
    
    if (/[^A-Za-z0-9]/.test(password)) score += 1;
    else feedback.push('Add special characters');
    
    // Common patterns check
    if (!/(.)\1{2,}/.test(password)) score += 1;
    else feedback.push('Avoid repeating characters');
    
    // Determine strength level
    let level, color;
    if (score <= 2) {
        level = 'Weak';
        color = '#ff4444';
    } else if (score <= 4) {
        level = 'Fair';
        color = '#ffaa00';
    } else if (score <= 6) {
        level = 'Good';
        color = '#00aa00';
    } else {
        level = 'Strong';
        color = '#00ff00';
    }
    
    return {
        score: Math.min(score, 7),
        level: level,
        color: color,
        feedback: feedback.length > 0 ? feedback : ['Great password!']
    };
}

function updateStrengthIndicator(strength, strengthBar, strengthText) {
    const percentage = (strength.score / 7) * 100;
    
    strengthBar.style.width = percentage + '%';
    strengthBar.style.background = `linear-gradient(90deg, ${strength.color}, ${strength.color}aa)`;
    
    if (strength.level !== 'none') {
        strengthText.innerHTML = `<strong>${strength.level}</strong> - ${strength.feedback.join(', ')}`;
        strengthText.style.color = strength.color;
    } else {
        strengthText.innerHTML = strength.feedback[0];
        strengthText.style.color = '#b0b0b0';
    }
}

// Scroll animations
function initScrollAnimations() {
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
    
    // Observe cards and sections
    const animatedElements = document.querySelectorAll('.card, .warning-item, .step');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Add some interactive effects
document.addEventListener('mousemove', function(e) {
    const cursor = document.querySelector('.cursor');
    if (!cursor) return;
    
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
});

// Add glow effect to cards on hover
document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.boxShadow = '0 20px 40px rgba(0, 255, 255, 0.3)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.boxShadow = 'none';
    });
});

// Animate icons on scroll
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const parallax = document.querySelectorAll('.animated-icon');
    
    parallax.forEach(icon => {
        const speed = 0.5;
        const yPos = -(scrolled * speed);
        icon.style.transform = `translateY(${yPos}px) rotate(${scrolled * 0.1}deg)`;
    });
});