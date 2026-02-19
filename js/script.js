// Mobile Menu Toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Sticky Navbar
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.padding = '10px 0';
    } else {
        navbar.style.padding = '20px 0';
    }
    
    lastScroll = currentScroll;
});

// Section Reveal Animation
const sections = document.querySelectorAll('.section');

const revealSection = () => {
    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (sectionTop < windowHeight - 100) {
            section.classList.add('visible');
            
            // Animate skill bars when skills section is visible
            if (section.id === 'skills' && !section.classList.contains('animated')) {
                animateSkills();
                section.classList.add('animated');
            }
        }
    });
};

window.addEventListener('scroll', revealSection);
revealSection();

// Skill Bar Animation
function animateSkills() {
    const skillBars = document.querySelectorAll('.skill-progress');
    
    skillBars.forEach(bar => {
        const progress = bar.getAttribute('data-progress');
        bar.style.width = progress + '%';
    });
}

// Form Validation
const contactForm = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');
const successMessage = document.getElementById('successMessage');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Clear previous errors
    clearErrors();
    
    let isValid = true;
    
    // Validate name
    if (nameInput.value.trim() === '') {
        showError('nameError', 'Name is required');
        nameInput.classList.add('error');
        isValid = false;
    } else if (nameInput.value.trim().length < 2) {
        showError('nameError', 'Name must be at least 2 characters');
        nameInput.classList.add('error');
        isValid = false;
    }
    
    // Validate email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailInput.value.trim() === '') {
        showError('emailError', 'Email is required');
        emailInput.classList.add('error');
        isValid = false;
    } else if (!emailPattern.test(emailInput.value.trim())) {
        showError('emailError', 'Please enter a valid email');
        emailInput.classList.add('error');
        isValid = false;
    }
    
    // Validate message
    if (messageInput.value.trim() === '') {
        showError('messageError', 'Message is required');
        messageInput.classList.add('error');
        isValid = false;
    } else if (messageInput.value.trim().length < 10) {
        showError('messageError', 'Message must be at least 10 characters');
        messageInput.classList.add('error');
        isValid = false;
    }
    
    // If form is valid, show success message
    if (isValid) {
        successMessage.classList.add('show');
        contactForm.reset();
        
        setTimeout(() => {
            successMessage.classList.remove('show');
        }, 3000);
    }
});

function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    errorElement.textContent = message;
    errorElement.classList.add('show');
}

function clearErrors() {
    const errorMessages = document.querySelectorAll('.error-message');
    const inputs = document.querySelectorAll('.form-input');
    
    errorMessages.forEach(error => {
        error.classList.remove('show');
        error.textContent = '';
    });
    
    inputs.forEach(input => {
        input.classList.remove('error');
    });
}

// Remove error on input
[nameInput, emailInput, messageInput].forEach(input => {
    input.addEventListener('input', () => {
        input.classList.remove('error');
        const errorId = input.id + 'Error';
        document.getElementById(errorId).classList.remove('show');
    });
});

// Active Nav Link on Scroll
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (pageYOffset >= sectionTop - 100) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});
