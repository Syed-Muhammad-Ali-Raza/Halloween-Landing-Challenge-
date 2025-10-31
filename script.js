document.addEventListener('DOMContentLoaded', () => {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const form = document.querySelector('.visit-form');

    mobileMenuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        const isExpanded = navMenu.classList.contains('active');
        mobileMenuToggle.setAttribute('aria-expanded', isExpanded);
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            mobileMenuToggle.setAttribute('aria-expanded', 'false');
        });
    });

    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            navbar.style.background = 'rgba(26, 0, 51, 0.98)';
        } else {
            navbar.style.background = 'rgba(26, 0, 51, 0.95)';
        }

        lastScroll = currentScroll;
    });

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

    const animateElements = document.querySelectorAll('.timeline-item, .exhibit-card, .event-card');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const formData = new FormData(form);
            const data = Object.fromEntries(formData);
            
            const submitButton = form.querySelector('button[type="submit"]');
            const originalText = submitButton.textContent;
            
            submitButton.textContent = 'Reserving...';
            submitButton.disabled = true;
            
            setTimeout(() => {
                alert(`Thank you for your reservation, ${data.name}! We'll send confirmation details to ${data.email}.`);
                form.reset();
                submitButton.textContent = originalText;
                submitButton.disabled = false;
            }, 1500);
        });
    }

    const exhibitCards = document.querySelectorAll('.exhibit-card');
    exhibitCards.forEach(card => {
        card.addEventListener('click', () => {
            const exhibitTitle = card.querySelector('h3').textContent;
            alert(`Exploring: ${exhibitTitle}\n\nThis exhibit is coming soon! Stay tuned for more details.`);
        });

        card.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                card.click();
            }
        });
    });

    let mouseX = 0;
    let mouseY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    const createFloatingPumpkin = () => {
        if (Math.random() > 0.7) {
            const pumpkin = document.createElement('div');
            pumpkin.innerHTML = '🎃';
            pumpkin.style.position = 'fixed';
            pumpkin.style.fontSize = '2rem';
            pumpkin.style.pointerEvents = 'none';
            pumpkin.style.zIndex = '9999';
            pumpkin.style.left = `${Math.random() * 100}%`;
            pumpkin.style.top = '-50px';
            pumpkin.style.opacity = '0.6';
            pumpkin.style.animation = 'floatDown 5s linear forwards';
            
            document.body.appendChild(pumpkin);
            
            setTimeout(() => {
                pumpkin.remove();
            }, 5000);
        }
    };

    setInterval(createFloatingPumpkin, 3000);

    const style = document.createElement('style');
    style.textContent = `
        @keyframes floatDown {
            to {
                top: 100vh;
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
});

