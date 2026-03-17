/**
 * TrainerX - Elite Fitness Coach
 * Professional JavaScript Application
 * © 2026 TrainerX - Afrofit Gym TRM
 */

// ============================================
// Configuration
// ============================================
const CONFIG = {
    whatsappNumber: '254701868583',
    locationUrl: 'https://maps.app.goo.gl/s9zhdnrxJyHfBFNU9',
    gymName: 'Afrofit Gym TRM'
};

// ============================================
// Data
// ============================================
const PROGRAMS = [
    {
        id: 1,
        name: 'Weight Loss Transform',
        icon: '🔥',
        duration: '12 weeks',
        price: 'KES 25,000',
        description: 'High-intensity fat-burning program with custom meal plans and weekly progress tracking'
    },
    {
        id: 2,
        name: 'Muscle Building',
        icon: '💪',
        duration: '16 weeks',
        price: 'KES 30,000',
        description: 'Strength training focused on lean muscle growth with progressive overload protocols'
    },
    {
        id: 3,
        name: 'Toning & Sculpting',
        icon: '✨',
        duration: '10 weeks',
        price: 'KES 22,000',
        description: 'Define and shape your physique with targeted workouts and body composition focus'
    },
    {
        id: 4,
        name: 'HIIT Bootcamp',
        icon: '⚡',
        duration: '8 weeks',
        price: 'KES 18,000',
        description: 'Maximum results in minimum time with explosive training and metabolic conditioning'
    },
    {
        id: 5,
        name: 'Personal 1-on-1',
        icon: '🎯',
        duration: 'Per session',
        price: 'KES 3,500',
        description: 'Fully customized training tailored to your goals with dedicated attention'
    },
    {
        id: 6,
        name: 'Group Classes',
        icon: '👥',
        duration: 'Monthly',
        price: 'KES 8,000',
        description: 'Energetic group sessions for motivation and community support'
    }
];

const MEAL_PLANS = [
    {
        name: 'Weight Loss Plan',
        calories: '1,400 kcal',
        meals: [
            'Protein Oats with Berries',
            'Grilled Chicken Salad',
            'Baked Salmon & Steamed Veggies',
            'Greek Yogurt & Almonds'
        ]
    },
    {
        name: 'Muscle Gain Plan',
        calories: '2,800 kcal',
        meals: [
            'Egg White Omelette & Avocado',
            'Brown Rice & Lean Beef',
            'Chicken Pasta with Veggies',
            'Protein Shake & Mixed Nuts'
        ]
    },
    {
        name: 'Balanced Nutrition',
        calories: '2,000 kcal',
        meals: [
            'Smoothie Bowl with Granola',
            'Quinoa Bowl with Chickpeas',
            'Grilled Fish & Sweet Potato',
            'Fresh Fruit & Almond Butter'
        ]
    }
];

const TESTIMONIALS = [
    {
        name: 'Sarah M.',
        result: 'Lost 18kg in 4 months',
        text: 'TrainerX changed my life! Her energy and dedication are unmatched. Best decision I ever made.'
    },
    {
        name: 'John K.',
        result: 'Gained 12kg muscle',
        text: 'The personalized approach made all the difference. Results speak for themselves!'
    },
    {
        name: 'Grace W.',
        result: 'Transformed body & mind',
        text: 'More than a trainer - she\'s a mentor. The meal plans and workouts are perfect.'
    }
];

// ============================================
// Navigation
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    renderPrograms();
    renderMealPlans();
    renderTestimonials();
    initializeScrollEffects();
});

function initializeNavigation() {
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        const icon = navToggle.querySelector('i');
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-times');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            const icon = navToggle.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        });
    });

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        const navbar = document.getElementById('navbar');
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(0, 0, 0, 0.98)';
        } else {
            navbar.style.background = 'rgba(0, 0, 0, 0.95)';
        }
    });
}

function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// ============================================
// Programs
// ============================================
function renderPrograms() {
    const grid = document.getElementById('programsGrid');
    if (!grid) return;

    grid.innerHTML = PROGRAMS.map(program => `
        <div class="program-card" onclick="openProgramModal(${program.id})">
            <div class="program-icon">${program.icon}</div>
            <h3 class="program-name">${program.name}</h3>
            <p class="program-description">${program.description}</p>
            <div class="program-meta">
                <span class="program-duration">${program.duration}</span>
                <span class="program-price">${program.price}</span>
            </div>
            <button class="btn btn-primary btn-block" onclick="event.stopPropagation(); bookProgram('${program.name}')">
                <i class="fab fa-whatsapp"></i>
                Book Now
            </button>
        </div>
    `).join('');
}

function openProgramModal(programId) {
    const program = PROGRAMS.find(p => p.id === programId);
    if (!program) return;

    const modalBody = document.getElementById('modalBody');
    modalBody.innerHTML = `
        <div class="program-icon" style="font-size: 64px; margin-bottom: 20px;">${program.icon}</div>
        <h2 style="font-size: 32px; margin-bottom: 16px;">${program.name}</h2>
        <p style="color: var(--text-secondary); margin-bottom: 24px; line-height: 1.6;">${program.description}</p>
        <div style="display: flex; justify-content: space-between; margin-bottom: 32px; padding: 20px; background: var(--dark-elevated); border-radius: 12px;">
            <div>
                <div style="color: var(--text-secondary); font-size: 14px;">Duration</div>
                <div style="font-weight: 700; color: var(--primary-purple); font-size: 18px;">${program.duration}</div>
            </div>
            <div>
                <div style="color: var(--text-secondary); font-size: 14px;">Investment</div>
                <div style="font-weight: 700; color: var(--primary-orange); font-size: 24px;">${program.price}</div>
            </div>
        </div>
        <div style="display: flex; gap: 12px;">
            <button class="btn btn-primary" style="flex: 1;" onclick="bookProgram('${program.name}')">
                <i class="fab fa-whatsapp"></i>
                Book Now
            </button>
            <button class="btn btn-secondary" onclick="closeModal()">Close</button>
        </div>
    `;

    document.getElementById('programModal').classList.add('active');
}

function closeModal() {
    document.getElementById('programModal').classList.remove('active');
}

// Close modal on outside click
document.getElementById('programModal')?.addEventListener('click', (e) => {
    if (e.target.id === 'programModal') {
        closeModal();
    }
});

// ============================================
// Meal Plans
// ============================================
function renderMealPlans() {
    const grid = document.getElementById('mealPlansGrid');
    if (!grid) return;

    grid.innerHTML = MEAL_PLANS.map(plan => `
        <div class="meal-plan-card">
            <h3 class="meal-plan-name">${plan.name}</h3>
            <div class="meal-plan-calories">${plan.calories}/day</div>
            <ul class="meal-plan-list">
                ${plan.meals.map(meal => `<li>${meal}</li>`).join('')}
            </ul>
            <button class="btn btn-meal btn-block" onclick="bookProgram('Custom Meal Plan')">
                <i class="fas fa-apple-alt"></i>
                Get Custom Plan
            </button>
        </div>
    `).join('');
}

// ============================================
// BMI Calculator
// ============================================
function calculateBMI() {
    const weight = parseFloat(document.getElementById('bmiWeight').value);
    const height = parseFloat(document.getElementById('bmiHeight').value);

    if (!weight || !height || weight <= 0 || height <= 0) {
        alert('Please enter valid weight and height values');
        return;
    }

    const heightInMeters = height / 100;
    const bmi = (weight / (heightInMeters * heightInMeters)).toFixed(1);

    let category = '';
    let categoryColor = '';

    if (bmi < 18.5) {
        category = 'Underweight';
        categoryColor = '#3b82f6';
    } else if (bmi < 25) {
        category = 'Normal Weight';
        categoryColor = '#10b981';
    } else if (bmi < 30) {
        category = 'Overweight';
        categoryColor = '#f59e0b';
    } else {
        category = 'Obese';
        categoryColor = '#ef4444';
    }

    const resultDiv = document.getElementById('bmiResult');
    resultDiv.innerHTML = `
        <div class="bmi-value">${bmi}</div>
        <div class="bmi-category" style="color: ${categoryColor}">${category}</div>
        <p style="margin-top: 16px; color: var(--text-secondary); font-size: 14px;">
            Ready to achieve your ideal weight? Let's create a personalized plan!
        </p>
        <button class="btn btn-primary" style="margin-top: 16px;" onclick="bookConsultation()">
            <i class="fab fa-whatsapp"></i>
            Book Consultation
        </button>
    `;
    resultDiv.classList.remove('hidden');

    // Smooth scroll to result
    resultDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// ============================================
// Testimonials
// ============================================
function renderTestimonials() {
    const grid = document.getElementById('testimonialsGrid');
    if (!grid) return;

    grid.innerHTML = TESTIMONIALS.map(testimonial => `
        <div class="testimonial-card">
            <div class="testimonial-stars">
                ${'<i class="fas fa-star"></i>'.repeat(5)}
            </div>
            <p class="testimonial-text">"${testimonial.text}"</p>
            <div class="testimonial-author">
                <div class="testimonial-name">${testimonial.name}</div>
                <div class="testimonial-result">${testimonial.result}</div>
            </div>
        </div>
    `).join('');
}

// ============================================
// Booking & Contact
// ============================================
function bookConsultation() {
    const message = `Hi TrainerX! I'd like to book a free consultation at ${CONFIG.gymName}.`;
    openWhatsApp(message);
}

function bookProgram(programName) {
    const message = `Hi TrainerX! I'm interested in the ${programName} program. Can we discuss the details?`;
    openWhatsApp(message);
}

function openWhatsApp(message) {
    const url = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
}

// ============================================
// Scroll Effects
// ============================================
function initializeScrollEffects() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe all cards
    const cards = document.querySelectorAll('.program-card, .meal-plan-card, .testimonial-card, .cert-card, .contact-card');
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
}

// ============================================
// Performance Optimization
// ============================================
// Lazy load images if any are added
if ('loading' in HTMLImageElement.prototype) {
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => {
        img.src = img.dataset.src;
    });
} else {
    // Fallback for browsers that don't support lazy loading
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
    document.body.appendChild(script);
}

// ============================================
// Analytics & Tracking (Optional)
// ============================================
function trackEvent(category, action, label) {
    // Add your analytics tracking code here
    // Example: gtag('event', action, { 'event_category': category, 'event_label': label });
    console.log(`Event tracked: ${category} - ${action} - ${label}`);
}

// Track button clicks
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('btn-primary')) {
        trackEvent('Engagement', 'Button Click', 'Primary CTA');
    }
});

// ============================================
// Utility Functions
// ============================================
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

// Smooth scroll for all anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// ============================================
// Service Worker Registration (Optional - for PWA)
// ============================================
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Uncomment to enable PWA functionality
        // navigator.serviceWorker.register('/sw.js')
        //     .then(registration => console.log('SW registered:', registration))
        //     .catch(error => console.log('SW registration failed:', error));
    });
}

console.log('🔥 TrainerX App Initialized Successfully!');