// Navigation functionality
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('.section');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

// Hamburger menu toggle
hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close menu when a link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Get the target section
        const targetId = link.getAttribute('data-section');
        const targetSection = document.getElementById(targetId);
        
        // Remove active class from all sections and links
        sections.forEach(section => section.classList.remove('active'));
        navLinks.forEach(navLink => navLink.classList.remove('active'));
        
        // Add active class to target section and link
        targetSection.classList.add('active');
        link.classList.add('active');
        
        // Close mobile menu
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
        
        // Scroll to top
        window.scrollTo(0, 0);
    });
});

// CTA Button functionality
const ctaButton = document.querySelector('.cta-button');
if (ctaButton) {
    ctaButton.addEventListener('click', () => {
        const drawingsSection = document.getElementById('drawings');
        sections.forEach(section => section.classList.remove('active'));
        navLinks.forEach(link => link.classList.remove('active'));
        
        drawingsSection.classList.add('active');
        document.querySelector('[data-section="drawings"]').classList.add('active');
        
        window.scrollTo(0, 0);
    });
}

// Gallery item click animation
const galleryItems = document.querySelectorAll('.gallery-item, .animation-item');
galleryItems.forEach(item => {
    item.addEventListener('click', function() {
        // Add a pulse animation effect
        this.style.transform = 'scale(0.98)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 100);
        
        // Optional: You can add a modal or lightbox effect here
        console.log('Item clicked:', this.querySelector('.item-title').textContent);
    });
});

// Smooth scroll behavior for navigation
document.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 100) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-section') === current) {
            link.classList.add('active');
        }
    });
});

// Animation observer for gallery items
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

galleryItems.forEach(item => {
    item.style.opacity = '0';
    observer.observe(item);
});

// Play button animation on hover
const playButtons = document.querySelectorAll('.play-button');
playButtons.forEach(button => {
    button.addEventListener('mouseenter', function() {
        this.style.animation = 'pulse 0.6s ease-out';
    });
});

// Add pulse animation dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0% {
            transform: scale(1);
        }
        50% {
            transform: scale(1.1);
        }
        100% {
            transform: scale(1);
        }
    }
`;
document.head.appendChild(style);

// Initialize - set home as active
window.addEventListener('load', () => {
    document.querySelector('[data-section="home"]').classList.add('active');
    document.getElementById('home').classList.add('active');
});

// Prevent default link behavior for section navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        if (this.hasAttribute('data-section')) {
            e.preventDefault();
        }
    });
});

// Add parallax effect on scroll
window.addEventListener('scroll', () => {
    const homeSection = document.querySelector('.home-section');
    if (homeSection.classList.contains('active')) {
        const scrollPosition = window.pageYOffset;
        const elements = homeSection.querySelectorAll('.home-section::before, .home-section::after');
        homeSection.style.backgroundPosition = `0 ${scrollPosition * 0.5}px`;
    }
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    const sectionArray = Array.from(sections);
    const currentSection = document.querySelector('.section.active');
    const currentIndex = sectionArray.indexOf(currentSection);
    
    if (e.key === 'ArrowRight' && currentIndex < sectionArray.length - 1) {
        const nextLink = document.querySelector(`[data-section="${sectionArray[currentIndex + 1].id}"]`);
        nextLink.click();
    } else if (e.key === 'ArrowLeft' && currentIndex > 0) {
        const prevLink = document.querySelector(`[data-section="${sectionArray[currentIndex - 1].id}"]`);
        prevLink.click();
    }
});
