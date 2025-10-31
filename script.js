document.addEventListener('DOMContentLoaded', () => {
    // Mobile menu functionality
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const form = document.querySelector('.visit-form');

    // Enhanced mobile menu with animation
    mobileMenuToggle.addEventListener('click', () => {
        const isActive = navMenu.classList.toggle('active');
        mobileMenuToggle.setAttribute('aria-expanded', isActive);
        mobileMenuToggle.classList.toggle('active');
        
        // Prevent body scroll when menu is open
        document.body.style.overflow = isActive ? 'hidden' : '';
    });

    // Close menu when clicking nav links
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            mobileMenuToggle.classList.remove('active');
            mobileMenuToggle.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!navMenu.contains(e.target) && !mobileMenuToggle.contains(e.target)) {
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                mobileMenuToggle.classList.remove('active');
                mobileMenuToggle.setAttribute('aria-expanded', 'false');
                document.body.style.overflow = '';
            }
        }
    });

    // Enhanced navbar scroll behavior
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            navbar.style.background = 'rgba(26, 0, 51, 0.98)';
            navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.7)';
        } else {
            navbar.style.background = 'rgba(26, 0, 51, 0.95)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.5)';
        }

        // Hide/show navbar on scroll
        if (currentScroll > lastScroll && currentScroll > 200) {
            navbar.style.transform = 'translateY(-100%)';
        } else {
            navbar.style.transform = 'translateY(0)';
        }

        lastScroll = currentScroll;
        updateActiveNavLink();
    });

    // Active navigation link highlighting
    const sections = document.querySelectorAll('section[id]');
    
    function updateActiveNavLink() {
        const scrollY = window.pageYOffset;

        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 150;
            const sectionId = section.getAttribute('id');

            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    // Smooth scrolling for anchor links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetSection = document.getElementById(targetId);
                
                if (targetSection) {
                    const navHeight = navbar.offsetHeight;
                    const targetPosition = targetSection.offsetTop - navHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // Enhanced intersection observer with stagger effect
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    entry.target.classList.add('animate-in');
                }, index * 100);
                observer.unobserve(entry.target);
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

    // Enhanced form validation and submission
    if (form) {
        // Set minimum date to today for date input
        const dateInput = form.querySelector('input[type="date"]');
        if (dateInput) {
            const today = new Date().toISOString().split('T')[0];
            dateInput.setAttribute('min', today);
        }

        const formInputs = form.querySelectorAll('input[required]');
        const errorMessages = {};

        // Real-time validation
        formInputs.forEach(input => {
            const errorDiv = document.createElement('div');
            errorDiv.className = 'error-message';
            errorDiv.setAttribute('aria-live', 'polite');
            errorDiv.style.display = 'none';
            input.parentElement.appendChild(errorDiv);
            errorMessages[input.name] = errorDiv;

            input.addEventListener('blur', () => validateField(input));
            input.addEventListener('input', () => {
                if (errorDiv.style.display !== 'none') {
                    validateField(input);
                }
            });
        });

        function validateField(input) {
            const errorDiv = errorMessages[input.name];
            let isValid = true;
            let message = '';

            // Remove existing error styling
            input.classList.remove('error');
            errorDiv.style.display = 'none';
            errorDiv.textContent = '';

            // Validation rules
            if (input.hasAttribute('required') && !input.value.trim()) {
                isValid = false;
                message = `${input.labels[0].textContent} is required`;
            } else if (input.type === 'email' && input.value) {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(input.value)) {
                    isValid = false;
                    message = 'Please enter a valid email address';
                }
            } else if (input.type === 'date' && input.value) {
                const selectedDate = new Date(input.value);
                const today = new Date();
                today.setHours(0, 0, 0, 0);
                if (selectedDate < today) {
                    isValid = false;
                    message = 'Please select a future date';
                }
            } else if (input.type === 'number' && input.value) {
                const num = parseInt(input.value);
                if (num < parseInt(input.getAttribute('min')) || num > parseInt(input.getAttribute('max'))) {
                    isValid = false;
                    message = `Please enter a number between ${input.getAttribute('min')} and ${input.getAttribute('max')}`;
                }
            }

            if (!isValid) {
                input.classList.add('error');
                errorDiv.textContent = message;
                errorDiv.style.display = 'block';
                input.setAttribute('aria-invalid', 'true');
            } else {
                input.setAttribute('aria-invalid', 'false');
            }

            return isValid;
        }

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Validate all fields
            let isFormValid = true;
            formInputs.forEach(input => {
                if (!validateField(input)) {
                    isFormValid = false;
                }
            });

            if (!isFormValid) {
                // Focus on first invalid field
                const firstError = form.querySelector('.error');
                if (firstError) {
                    firstError.focus();
                    firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
                return;
            }
            
            const formData = new FormData(form);
            const data = Object.fromEntries(formData);
            
            const submitButton = form.querySelector('button[type="submit"]');
            const originalText = submitButton.textContent;
            
            // Show success message instead of alert
            submitButton.textContent = 'Reserving...';
            submitButton.disabled = true;
            submitButton.setAttribute('aria-busy', 'true');
            
            // Simulate API call
            setTimeout(() => {
                showSuccessMessage(`Thank you, ${data.name}! We'll send confirmation details to ${data.email}.`);
                form.reset();
                
                // Clear any error states
                formInputs.forEach(input => {
                    input.classList.remove('error');
                    input.setAttribute('aria-invalid', 'false');
                    errorMessages[input.name].style.display = 'none';
                });
                
                submitButton.textContent = originalText;
                submitButton.disabled = false;
                submitButton.setAttribute('aria-busy', 'false');
            }, 1500);
        });
    }

    // Success message function
    function showSuccessMessage(message) {
        // Remove existing success message if any
        const existing = document.querySelector('.success-message');
        if (existing) existing.remove();

        const successDiv = document.createElement('div');
        successDiv.className = 'success-message';
        successDiv.setAttribute('role', 'alert');
        successDiv.setAttribute('aria-live', 'polite');
        successDiv.textContent = message;
        document.body.appendChild(successDiv);

        // Animate in
        setTimeout(() => successDiv.classList.add('show'), 10);

        // Remove after 5 seconds
        setTimeout(() => {
            successDiv.classList.remove('show');
            setTimeout(() => successDiv.remove(), 300);
        }, 5000);
    }

    // Enhanced exhibit card interactions
    const exhibitCards = document.querySelectorAll('.exhibit-card');
    exhibitCards.forEach(card => {
        card.addEventListener('click', () => {
            const exhibitTitle = card.querySelector('h3').textContent;
            showExhibitModal(exhibitTitle);
        });

        card.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                card.click();
            }
        });
    });

    // Modal function for exhibits
    function showExhibitModal(title) {
        const modal = document.createElement('div');
        modal.className = 'exhibit-modal';
        modal.setAttribute('role', 'dialog');
        modal.setAttribute('aria-labelledby', 'modal-title');
        modal.setAttribute('aria-modal', 'true');
        modal.innerHTML = `
            <div class="modal-content">
                <button class="modal-close" aria-label="Close modal">&times;</button>
                <h3 id="modal-title">${title}</h3>
                <p>This exhibit is coming soon! Stay tuned for more details about this fascinating part of Halloween history.</p>
                <button class="btn btn-primary modal-ok">Got it!</button>
            </div>
        `;

        document.body.appendChild(modal);
        document.body.style.overflow = 'hidden';

        // Focus trap
        const closeBtn = modal.querySelector('.modal-close');
        const okBtn = modal.querySelector('.modal-ok');
        closeBtn.focus();

        const closeModal = () => {
            modal.classList.add('closing');
            setTimeout(() => {
                modal.remove();
                document.body.style.overflow = '';
            }, 300);
        };

        closeBtn.addEventListener('click', closeModal);
        okBtn.addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });

        document.addEventListener('keydown', function escHandler(e) {
            if (e.key === 'Escape') {
                closeModal();
                document.removeEventListener('keydown', escHandler);
            }
        });
    }

    // Floating pumpkin effect (optimized)
    const pumpkinInterval = setInterval(() => {
        if (Math.random() > 0.7 && document.visibilityState === 'visible') {
            createFloatingPumpkin();
        }
    }, 3000);

    // Cleanup on page unload
    window.addEventListener('beforeunload', () => {
        clearInterval(pumpkinInterval);
    });

    function createFloatingPumpkin() {
        const pumpkin = document.createElement('div');
        pumpkin.className = 'floating-pumpkin';
        pumpkin.innerHTML = '🎃';
        pumpkin.setAttribute('aria-hidden', 'true');
        pumpkin.style.position = 'fixed';
        pumpkin.style.fontSize = '2rem';
        pumpkin.style.pointerEvents = 'none';
        pumpkin.style.zIndex = '9999';
        pumpkin.style.left = `${Math.random() * 100}%`;
        pumpkin.style.top = '-50px';
        pumpkin.style.opacity = '0.6';
        
        document.body.appendChild(pumpkin);
        
        // Use requestAnimationFrame for smoother animation
        requestAnimationFrame(() => {
            pumpkin.style.animation = 'floatDown 5s linear forwards';
        });
        
        setTimeout(() => {
            pumpkin.style.opacity = '0';
            setTimeout(() => pumpkin.remove(), 300);
        }, 4700);
    }

    // Add CSS for animations and styles
    const style = document.createElement('style');
    style.textContent = `
        @keyframes floatDown {
            to {
                top: 100vh;
                transform: rotate(360deg);
            }
        }

        .nav-link.active {
            color: var(--orange);
        }

        .nav-link.active::after {
            width: 100%;
        }

        .error-message {
            color: #ff4444;
            font-size: 0.875rem;
            margin-top: 0.5rem;
            display: block;
        }

        .form-group input.error {
            border-color: #ff4444;
            box-shadow: 0 0 10px rgba(255, 68, 68, 0.3);
        }

        .success-message {
            position: fixed;
            top: 100px;
            left: 50%;
            transform: translateX(-50%) translateY(-100px);
            background: linear-gradient(135deg, var(--orange) 0%, var(--yellow) 100%);
            color: var(--black);
            padding: 1.5rem 2rem;
            border-radius: 50px;
            box-shadow: 0 10px 40px rgba(255, 107, 53, 0.6);
            z-index: 10000;
            opacity: 0;
            transition: all 0.3s ease;
            font-weight: 600;
            max-width: 90%;
            text-align: center;
        }

        .success-message.show {
            transform: translateX(-50%) translateY(0);
            opacity: 1;
        }

        .exhibit-modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.8);
            backdrop-filter: blur(5px);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            opacity: 0;
            animation: fadeIn 0.3s ease forwards;
        }

        .exhibit-modal.closing {
            animation: fadeOut 0.3s ease forwards;
        }

        @keyframes fadeIn {
            to { opacity: 1; }
        }

        @keyframes fadeOut {
            to { opacity: 0; }
        }

        .modal-content {
            background: linear-gradient(135deg, var(--purple) 0%, var(--dark-purple) 100%);
            padding: 2.5rem;
            border-radius: 20px;
            border: 2px solid var(--orange);
            max-width: 500px;
            width: 90%;
            position: relative;
            box-shadow: 0 10px 50px rgba(0, 0, 0, 0.5);
        }

        .modal-close {
            position: absolute;
            top: 1rem;
            right: 1rem;
            background: transparent;
            border: none;
            color: var(--orange);
            font-size: 2rem;
            cursor: pointer;
            width: 40px;
            height: 40px;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 50%;
            transition: all 0.3s ease;
        }

        .modal-close:hover,
        .modal-close:focus {
            background: rgba(255, 107, 53, 0.2);
            transform: rotate(90deg);
            outline: none;
        }

        .modal-content h3 {
            color: var(--orange);
            margin-bottom: 1rem;
            font-size: 1.8rem;
        }

        .modal-content p {
            margin-bottom: 1.5rem;
            line-height: 1.6;
        }

        .modal-ok {
            width: 100%;
        }

        .navbar {
            transition: transform 0.3s ease, background 0.3s ease, box-shadow 0.3s ease;
        }

        @media (prefers-reduced-motion: reduce) {
            * {
                animation-duration: 0.01ms !important;
                animation-iteration-count: 1 !important;
                transition-duration: 0.01ms !important;
            }
        }
    `;
    document.head.appendChild(style);
});

