// Women Invest + NeuronSpark AI Summit - Landing Page Scripts

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initFormValidation();
    initPhoneMask();
    initSmoothScroll();
    initFormSubmission();
    initScrollAnimations();
});

// Phone mask for Brazilian format
function initPhoneMask() {
    const phoneInput = document.getElementById('whatsapp');
    if (!phoneInput) return;

    phoneInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');

        if (value.length > 11) {
            value = value.slice(0, 11);
        }

        if (value.length > 0) {
            if (value.length <= 2) {
                value = '(' + value;
            } else if (value.length <= 7) {
                value = '(' + value.slice(0, 2) + ') ' + value.slice(2);
            } else {
                value = '(' + value.slice(0, 2) + ') ' + value.slice(2, 7) + '-' + value.slice(7);
            }
        }

        e.target.value = value;
    });
}

// Form validation
function initFormValidation() {
    const form = document.getElementById('formInscricao');
    if (!form) return;

    const inputs = form.querySelectorAll('input[required], textarea[required]');

    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });

        input.addEventListener('input', function() {
            if (this.classList.contains('error')) {
                validateField(this);
            }
        });
    });
}

function validateField(field) {
    const isValid = field.checkValidity();

    if (!isValid) {
        field.classList.add('error');
        showFieldError(field);
    } else {
        field.classList.remove('error');
        hideFieldError(field);
    }

    return isValid;
}

function showFieldError(field) {
    let errorEl = field.parentNode.querySelector('.field-error');

    if (!errorEl) {
        errorEl = document.createElement('span');
        errorEl.className = 'field-error';
        errorEl.style.cssText = 'color: #e53e3e; font-size: 0.75rem; margin-top: 0.25rem; display: block;';
        field.parentNode.appendChild(errorEl);
    }

    if (field.validity.valueMissing) {
        errorEl.textContent = 'Este campo é obrigatório';
    } else if (field.validity.typeMismatch) {
        if (field.type === 'email') {
            errorEl.textContent = 'Digite um e-mail válido';
        }
    } else {
        errorEl.textContent = 'Valor inválido';
    }
}

function hideFieldError(field) {
    const errorEl = field.parentNode.querySelector('.field-error');
    if (errorEl) {
        errorEl.remove();
    }
}

// Smooth scroll for anchor links
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetEl = document.querySelector(targetId);

            if (targetEl) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetEl.getBoundingClientRect().top + window.pageYOffset - headerHeight - 20;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Form submission
function initFormSubmission() {
    const form = document.getElementById('formInscricao');
    if (!form) return;

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        // Validate all required fields
        const requiredFields = form.querySelectorAll('input[required], textarea[required]');
        let isValid = true;

        requiredFields.forEach(field => {
            if (field.type === 'radio') {
                const radioGroup = form.querySelectorAll(`input[name="${field.name}"]`);
                const isChecked = Array.from(radioGroup).some(radio => radio.checked);
                if (!isChecked) {
                    isValid = false;
                    // Highlight the radio group
                    radioGroup.forEach(radio => {
                        radio.closest('.radio-label').style.color = '#e53e3e';
                    });
                }
            } else if (field.type === 'checkbox') {
                if (!field.checked) {
                    isValid = false;
                    field.closest('.checkbox-label').style.color = '#e53e3e';
                }
            } else {
                if (!validateField(field)) {
                    isValid = false;
                }
            }
        });

        if (!isValid) {
            // Scroll to first error
            const firstError = form.querySelector('.error, .field-error');
            if (firstError) {
                firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
            return;
        }

        // Collect form data
        const formData = new FormData(form);
        const data = {};

        formData.forEach((value, key) => {
            if (data[key]) {
                if (Array.isArray(data[key])) {
                    data[key].push(value);
                } else {
                    data[key] = [data[key], value];
                }
            } else {
                data[key] = value;
            }
        });

        // Show loading state
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = 'Enviando...';
        submitBtn.disabled = true;

        // Simulate submission (replace with actual API call)
        setTimeout(() => {
            // Show success message
            showSuccessMessage();
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;

            // Log data for debugging (remove in production)
            console.log('Form data:', data);
        }, 1500);
    });
}

function showSuccessMessage() {
    const form = document.getElementById('formInscricao');
    const successDiv = document.createElement('div');
    successDiv.className = 'success-message';
    successDiv.innerHTML = `
        <div style="
            background: linear-gradient(135deg, #e8c4ce 0%, #D9A5B3 100%);
            padding: 3rem;
            border-radius: 12px;
            text-align: center;
            margin: 2rem 0;
        ">
            <svg style="width: 64px; height: 64px; color: #701D30; margin-bottom: 1rem;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                <polyline points="22 4 12 14.01 9 11.01"></polyline>
            </svg>
            <h3 style="color: #701D30; font-family: 'Playfair Display', serif; font-size: 1.75rem; margin-bottom: 1rem;">
                Inscrição confirmada!
            </h3>
            <p style="color: #5a1726; font-size: 1.125rem; margin-bottom: 0.5rem;">
                Você receberá um e-mail de confirmação em breve.
            </p>
            <p style="color: #7A7A85; font-size: 0.875rem;">
                Nos vemos no dia 06 de dezembro!
            </p>
        </div>
    `;

    form.style.display = 'none';
    form.parentNode.insertBefore(successDiv, form.nextSibling);

    // Scroll to success message
    successDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// Scroll animations
function initScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Add animation classes to elements
    const animateElements = document.querySelectorAll(
        '.feature-card, .demo-card, .benefit-item, .timeline-item, .faq-item, .about-card'
    );

    animateElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = `opacity 0.5s ease ${index * 0.1}s, transform 0.5s ease ${index * 0.1}s`;
        observer.observe(el);
    });

    // Add CSS for animation
    const style = document.createElement('style');
    style.textContent = `
        .animate-in {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }

        .form-group input.error,
        .form-group textarea.error {
            border-color: #e53e3e !important;
            box-shadow: 0 0 0 3px rgba(229, 62, 62, 0.1) !important;
        }
    `;
    document.head.appendChild(style);
}

// Utility: Track scroll position for header
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.boxShadow = '0 4px 20px rgba(112, 29, 48, 0.12)';
    } else {
        header.style.boxShadow = '0 2px 8px rgba(112, 29, 48, 0.08)';
    }
});
