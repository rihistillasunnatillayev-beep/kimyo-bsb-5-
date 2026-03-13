// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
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

// Scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, observerOptions);

// Observe elements for scroll animations
document.querySelectorAll('.about-card, .method-card, .diagram-card, .team-member').forEach(el => {
    el.classList.add('scroll-animate');
    observer.observe(el);
});

// Interactive Process Diagram
const processSteps = document.querySelectorAll('.process-step');
const processInfo = {
    1: {
        title: 'Gaz Chiqindilari',
        description: 'Sanoat jarayonlari natijasida chiqadigan CO₂, SO₂, NOₓ va boshqa gazlar atmosferaga tarqaladi.'
    },
    2: {
        title: 'Kimyoviy Reaktsiya',
        description: 'Gazlar nam havoda erib, kislotali birikmalar hosil qiladi va metallar bilan reaktsiyaga kirishadi.'
    },
    3: {
        title: 'Korroziya',
        description: 'Metallarning kislotali ta\'sirida yemirilishi, bu esa inshootlar va konstruktsiyalarga zarar yetkazadi.'
    },
    4: {
        title: 'Neytrallash',
        description: 'Katalitik konvertorlar va neytrallash reagentlari orqali zararli birikmalarni zararsizlantirish.'
    }
};

processSteps.forEach(step => {
    step.addEventListener('click', function() {
        const stepNumber = this.dataset.step;
        const info = processInfo[stepNumber];
        
        // Remove active class from all steps
        processSteps.forEach(s => s.classList.remove('active'));
        
        // Add active class to clicked step
        this.classList.add('active');
        
        // Show information popup
        showProcessInfo(info);
    });
});

function showProcessInfo(info) {
    // Remove existing popup if any
    const existingPopup = document.querySelector('.process-popup');
    if (existingPopup) {
        existingPopup.remove();
    }
    
    // Create popup
    const popup = document.createElement('div');
    popup.className = 'process-popup';
    popup.innerHTML = `
        <div class="popup-content">
            <h3>${info.title}</h3>
            <p>${info.description}</p>
            <button class="close-popup"><i class="fas fa-times"></i></button>
        </div>
    `;
    
    document.body.appendChild(popup);
    
    // Add popup styles
    popup.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: white;
        padding: 2rem;
        border-radius: 15px;
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        max-width: 400px;
        animation: popupFadeIn 0.3s ease;
    `;
    
    popup.querySelector('.popup-content').style.cssText = `
        position: relative;
    `;
    
    popup.querySelector('h3').style.cssText = `
        color: var(--dark-color);
        margin-bottom: 1rem;
    `;
    
    popup.querySelector('p').style.cssText = `
        color: var(--text-color);
        line-height: 1.6;
    `;
    
    const closeBtn = popup.querySelector('.close-popup');
    closeBtn.style.cssText = `
        position: absolute;
        top: -10px;
        right: -10px;
        background: var(--accent-color);
        color: white;
        border: none;
        width: 30px;
        height: 30px;
        border-radius: 50%;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
    `;
    
    // Close popup when clicking close button
    closeBtn.addEventListener('click', () => {
        popup.remove();
    });
    
    // Close popup when clicking outside
    setTimeout(() => {
        document.addEventListener('click', function closePopup(e) {
            if (!popup.contains(e.target)) {
                popup.remove();
                document.removeEventListener('click', closePopup);
            }
        });
    }, 100);
}

// Add popup animation
const style = document.createElement('style');
style.textContent = `
    @keyframes popupFadeIn {
        from {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.8);
        }
        to {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
        }
    }
`;
document.head.appendChild(style);

// Animate circular progress bars when they come into view
const progressCircles = document.querySelectorAll('.progress-circle');

const progressObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const circle = entry.target;
            const progress = circle.dataset.progress;
            
            // Animate the progress
            setTimeout(() => {
                circle.style.setProperty('--progress', progress);
            }, 200);
            
            progressObserver.unobserve(circle);
        }
    });
}, { threshold: 0.5 });

progressCircles.forEach(circle => {
    // Set initial progress to 0
    circle.style.setProperty('--progress', '0');
    progressObserver.observe(circle);
});

// Animate chart bars when they come into view
const chartBars = document.querySelectorAll('.chart-bar');

const chartObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const bar = entry.target;
            const width = bar.style.width;
            
            // Reset width to 0 and animate to target width
            bar.style.width = '0';
            setTimeout(() => {
                bar.style.width = width;
            }, 100);
            
            chartObserver.unobserve(bar);
        }
    });
}, { threshold: 0.5 });

chartBars.forEach(bar => {
    chartObserver.observe(bar);
});

// Animate line charts when they come into view
const chartLines = document.querySelectorAll('.chart-line');

const lineChartObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const line = entry.target;
            const height = line.style.height;
            
            // Reset height to 0 and animate to target height
            line.style.height = '0';
            setTimeout(() => {
                line.style.height = height;
            }, 100);
            
            lineChartObserver.unobserve(line);
        }
    });
}, { threshold: 0.5 });

chartLines.forEach(line => {
    lineChartObserver.observe(line);
});

// Header background on scroll
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.98)';
        header.style.boxShadow = '0 5px 30px rgba(0, 0, 0, 0.15)';
    } else {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    }
});

// Add hover effect to team members
const teamMembers = document.querySelectorAll('.team-member');
teamMembers.forEach(member => {
    member.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-15px) scale(1.02)';
    });
    
    member.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Dynamic year in footer
const yearSpan = document.createElement('span');
yearSpan.textContent = new Date().getFullYear();
const footerText = document.querySelector('.footer p');
if (footerText) {
    footerText.innerHTML = footerText.innerHTML.replace('2024', yearSpan.outerHTML);
}

// Add loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Easter egg: Konami code for fun
let konamiCode = [];
const konamiPattern = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);
    
    if (konamiCode.join('') === konamiPattern.join('')) {
        activateEasterEgg();
    }
});

function activateEasterEgg() {
    const message = document.createElement('div');
    message.textContent = '🧪 Kimyoviy tozalash - kelajak uchun! ⚗️';
    message.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: linear-gradient(135deg, #3498db 0%, #2ecc71 50%, #e74c3c 100%);
        color: white;
        padding: 2rem 3rem;
        border-radius: 15px;
        font-size: 2rem;
        font-weight: bold;
        z-index: 10000;
        animation: easterEggPulse 2s ease;
    `;
    
    document.body.appendChild(message);
    
    setTimeout(() => {
        message.remove();
    }, 3000);
    
    // Add animation
    const easterEggStyle = document.createElement('style');
    easterEggStyle.textContent = `
        @keyframes easterEggPulse {
            0%, 100% { transform: translate(-50%, -50%) scale(1); }
            50% { transform: translate(-50%, -50%) scale(1.1); }
        }
    `;
    document.head.appendChild(easterEggStyle);
}
