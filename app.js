// Portfolio data
const portfolioData = [
    { id: 1, category: 'portrait', title: 'Portrait Photography - Studio Session', description: image: 'images/portraits/photo1.jpg'  // IMG_8634.jpg},
    { id: 2, category: 'vehicules', title: 'Motorcycle Photography - Custom Bike', description: 'Moto custom avec détails et chromes' },
    { id: 3, category: 'evenementiel', title: 'Event Photography - Live Concert', description: 'Photographie événementielle en live' },
    { id: 4, category: 'rolling', title: 'Rolling Shoot - Urban Setting Bordeaux', description: 'Rolling shoot dynamique en ville' },
    { id: 5, category: 'portrait', title: 'Portrait Photography - Natural Light', description: 'Portrait en lumière naturelle' },
    { id: 6, category: 'vehicules', title: 'Vehicle Detail - Creative Angle', description: 'Détail véhicule - Angle créatif' },
    { id: 7, category: 'evenementiel', title: 'Event Photography - Action Shot', description: 'Photographie d\'action événementielle' },
    { id: 8, category: 'rolling', title: 'Motorcycle Rolling Shoot - Highway', description: 'Moto en mouvement sur autoroute' },
    { id: 9, category: 'portrait', title: 'Portrait Photography - Outdoor Session', description: 'Séance portrait en extérieur' },
    { id: 10, category: 'vehicules', title: 'Classic Car Photography', description: 'Voiture classique - Style vintage' },
    { id: 11, category: 'evenementiel', title: 'Event Photography - Biker Meeting', description: 'Rassemblement de bikers' },
    { id: 12, category: 'rolling', title: 'Rolling Shoot - Sunset Drive', description: 'Rolling shoot au coucher de soleil' },
    { id: 13, category: 'portrait', title: 'Portrait Photography - Biker Style', description: 'Portrait de biker avec style' },
    { id: 14, category: 'vehicules', title: 'Motorcycle Detail - Engine Shot', description: 'Détail moteur de moto' },
    { id: 15, category: 'evenementiel', title: 'Event Photography - Festival', description: 'Festival et événement culturel' }
];

let currentImageIndex = 0;
let currentFilter = 'all';

// Initialize the application
function init() {
    generatePortfolio();
    initNavigation();
    initPortfolioFilters();
    initLightbox();
    initContactForm();
    initScrollReveal();
    initBackToTop();
}

// Generate portfolio items
function generatePortfolio() {
    const portfolioGrid = document.getElementById('portfolioGrid');
    portfolioGrid.innerHTML = '';
    
    portfolioData.forEach((item, index) => {
        const portfolioItem = document.createElement('div');
        portfolioItem.className = 'portfolio-item scroll-reveal';
        portfolioItem.dataset.category = item.category;
        portfolioItem.dataset.index = index;
        
        portfolioItem.innerHTML = `
            <div class="portfolio-image">${item.title}</div>
            <div class="portfolio-overlay">
                <span class="portfolio-category">${getCategoryLabel(item.category)}</span>
            </div>
        `;
        
        portfolioItem.addEventListener('click', () => openLightbox(index));
        portfolioGrid.appendChild(portfolioItem);
    });
}

// Get category label in French
function getCategoryLabel(category) {
    const labels = {
        portrait: 'Portrait',
        vehicules: 'Véhicules & Motos',
        evenementiel: 'Événementiel',
        rolling: 'Rolling Shoots'
    };
    return labels[category] || category;
}

// Initialize navigation
function initNavigation() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    const header = document.getElementById('header');
    
    // Hamburger menu toggle
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Close menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    
    // Header scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

// Initialize portfolio filters
function initPortfolioFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.dataset.filter;
            currentFilter = filter;
            
            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Filter items
            portfolioItems.forEach(item => {
                if (filter === 'all' || item.dataset.category === filter) {
                    item.classList.remove('hide');
                    setTimeout(() => {
                        item.style.display = 'block';
                    }, 0);
                } else {
                    item.classList.add('hide');
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

// Initialize lightbox
function initLightbox() {
    const lightbox = document.getElementById('lightbox');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');
    
    lightboxClose.addEventListener('click', closeLightbox);
    lightboxPrev.addEventListener('click', () => navigateLightbox('prev'));
    lightboxNext.addEventListener('click', () => navigateLightbox('next'));
    
    // Close on background click
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') navigateLightbox('prev');
        if (e.key === 'ArrowRight') navigateLightbox('next');
    });
}

// Open lightbox
function openLightbox(index) {
    const lightbox = document.getElementById('lightbox');
    currentImageIndex = index;
    updateLightboxContent();
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close lightbox
function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
}

// Navigate lightbox
function navigateLightbox(direction) {
    const visibleItems = getVisiblePortfolioItems();
    
    if (direction === 'prev') {
        currentImageIndex = (currentImageIndex - 1 + visibleItems.length) % visibleItems.length;
    } else {
        currentImageIndex = (currentImageIndex + 1) % visibleItems.length;
    }
    
    updateLightboxContent();
}

// Get visible portfolio items based on current filter
function getVisiblePortfolioItems() {
    if (currentFilter === 'all') {
        return portfolioData;
    }
    return portfolioData.filter(item => item.category === currentFilter);
}

// Update lightbox content
function updateLightboxContent() {
    const visibleItems = getVisiblePortfolioItems();
    const item = visibleItems[currentImageIndex];
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxCaption = document.getElementById('lightboxCaption');
    
    lightboxImage.textContent = item.title;
    lightboxCaption.textContent = item.description;
}

// Initialize contact form
function initContactForm() {
    const form = document.getElementById('contactForm');
    const formSuccess = document.getElementById('formSuccess');
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const project = document.getElementById('project').value;
        const message = document.getElementById('message').value;
        
        // Simple validation
        if (!name || !email || !project || !message) {
            alert('Veuillez remplir tous les champs requis.');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Veuillez entrer une adresse email valide.');
            return;
        }
        
        // Show success message
        formSuccess.classList.add('show');
        form.reset();
        
        // Hide success message after 5 seconds
        setTimeout(() => {
            formSuccess.classList.remove('show');
        }, 5000);
    });
}

// Initialize scroll reveal animations
function initScrollReveal() {
    const reveals = document.querySelectorAll('.scroll-reveal');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    reveals.forEach(element => {
        observer.observe(element);
    });
}

// Initialize back to top button
function initBackToTop() {
    const backToTop = document.getElementById('backToTop');
    
    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Show/hide button based on scroll position
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTop.style.opacity = '1';
            backToTop.style.pointerEvents = 'auto';
        } else {
            backToTop.style.opacity = '0';
            backToTop.style.pointerEvents = 'none';
        }
    });
}

// Initialize on DOM load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}