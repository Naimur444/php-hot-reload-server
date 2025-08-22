// PHP Hot Reload Demo JavaScript

document.addEventListener('DOMContentLoaded', function() {
    console.log('🔥 PHP Hot Reload Demo loaded!');
    
    // Add some interactive functionality
    initializeDemo();
    
    // Add click effects to navigation links
    addNavigationEffects();
    
    // Add form enhancements
    enhanceForms();
    
    // Add some fun animations
    addAnimations();
});

function initializeDemo() {
    // Add a timestamp to show when the page was loaded
    const timestamp = new Date().toLocaleString();
    console.log(`Page loaded at: ${timestamp}`);
    
    // Create a small indicator showing JavaScript is working
    const indicator = document.createElement('div');
    indicator.style.cssText = `
        position: fixed;
        bottom: 10px;
        left: 10px;
        background: #2ecc71;
        color: white;
        padding: 5px 10px;
        border-radius: 3px;
        font-family: monospace;
        font-size: 11px;
        z-index: 9998;
        opacity: 0.7;
    `;
    indicator.textContent = `JS Active - ${timestamp}`;
    document.body.appendChild(indicator);
    
    // Remove the indicator after 5 seconds
    setTimeout(() => {
        if (indicator.parentNode) {
            indicator.parentNode.removeChild(indicator);
        }
    }, 5000);
}

function addNavigationEffects() {
    const navLinks = document.querySelectorAll('.nav-link, header nav a');
    
    navLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px) scale(1.05)';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
        
        link.addEventListener('click', function(e) {
            // Add a ripple effect
            const ripple = document.createElement('span');
            ripple.style.cssText = `
                position: absolute;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.6);
                transform: scale(0);
                animation: ripple 0.6s linear;
                pointer-events: none;
            `;
            
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
            ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => {
                if (ripple.parentNode) {
                    ripple.parentNode.removeChild(ripple);
                }
            }, 600);
        });
    });
}

function enhanceForms() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        // Add loading state to submit buttons
        form.addEventListener('submit', function() {
            const submitBtn = this.querySelector('button[type="submit"], input[type="submit"]');
            if (submitBtn) {
                const originalText = submitBtn.textContent || submitBtn.value;
                submitBtn.textContent = 'Sending...';
                submitBtn.disabled = true;
                
                // Re-enable after a short delay (in case of validation errors)
                setTimeout(() => {
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                }, 2000);
            }
        });
        
        // Add real-time validation feedback
        const inputs = form.querySelectorAll('input[required], textarea[required]');
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                if (this.value.trim() === '') {
                    this.style.borderColor = '#e74c3c';
                    this.style.boxShadow = '0 0 0 3px rgba(231, 76, 60, 0.1)';
                } else {
                    this.style.borderColor = '#27ae60';
                    this.style.boxShadow = '0 0 0 3px rgba(39, 174, 96, 0.1)';
                }
            });
            
            input.addEventListener('input', function() {
                if (this.style.borderColor) {
                    this.style.borderColor = '';
                    this.style.boxShadow = '';
                }
            });
        });
    });
}

function addAnimations() {
    // Add fade-in animation to sections
    const sections = document.querySelectorAll('section');
    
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
    
    sections.forEach((section, index) => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(section);
    });
    
    // Add hover effects to info items
    const infoItems = document.querySelectorAll('.info-item');
    infoItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.15)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 2px 5px rgba(0, 0, 0, 0.1)';
        });
    });
    
    // Add click effect to test box
    const testBox = document.querySelector('.test-box');
    if (testBox) {
        testBox.addEventListener('click', function() {
            this.style.transform = 'scale(0.98)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        });
        
        testBox.style.cursor = 'pointer';
        testBox.title = 'Click to refresh the page and see the number change!';
    }
}

// Add CSS for ripple animation
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Console welcome message
console.log(`
🔥 PHP Hot Reload Extension Demo
================================
This demo showcases the hot reload functionality.
Try editing any PHP, CSS, or JS files and watch the browser refresh automatically!

Features demonstrated:
- PHP server integration
- File watching and hot reload
- Form handling
- API endpoints
- Interactive JavaScript

Happy coding! 🚀
`);
