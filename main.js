
document.addEventListener('DOMContentLoaded', function () {

    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function () {
            navMenu.classList.toggle('active');
            const icon = this.querySelector('i');
            icon.classList.toggle('fa-bars');
            icon.classList.toggle('fa-times');
        });
    }


    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                navMenu.classList.remove('active');
                const icon = mobileMenuToggle.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    });
});


document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            window.scrollTo({
                top: target.offsetTop - 70,
                behavior: 'smooth'
            });
        }
    });
});



window.addEventListener('scroll', function () {
    const navbar = document.querySelector('.navbar');
    navbar.style.boxShadow =
        window.scrollY > 50
            ? '0 4px 12px rgba(255, 105, 180, 0.15)'
            : '0 4px 6px rgba(255, 105, 180, 0.1)';
});


function animateCounter(element, target, duration = 2000) {
    let current = 0;
    const increment = target / (duration / 16);

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

const statsObserver = new IntersectionObserver(
    entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.querySelectorAll('.stat-number').forEach(stat => {
                    const target = parseInt(stat.dataset.target);
                    animateCounter(stat, target);
                });
                statsObserver.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.5 }
);

const statsSection = document.querySelector('.stats');
if (statsSection) statsObserver.observe(statsSection);


const quoteText = document.getElementById('quoteText');
const quoteAuthor = document.getElementById('quoteAuthor');
const refreshQuoteBtn = document.getElementById('refreshQuote');
const quoteCard = document.getElementById('quoteCard');


const fallbackQuotes = [
    { text: "Hope is being able to see that there is light despite all the darkness.", author: "Desmond Tutu" },
    { text: "You are stronger than you know.", author: "A.A. Milne" },
    { text: "Difficult roads lead to beautiful destinations.", author: "Unknown" },
    { text: "The purpose of life is to believe, to hope, and to strive.", author: "Indira Gandhi" }
];

let fallbackIndex = 0;

async function fetchQuote() {
    try {
        quoteCard.style.opacity = "0.5";
        refreshQuoteBtn.disabled = true;

        const res = await fetch("https://api.quotable.io/random");
        if (!res.ok) throw new Error("API error");
        const data = await res.json();

        displayQuote(data.content, data.author);
    } catch (error) {
        const quote = fallbackQuotes[fallbackIndex];
        displayQuote(quote.text, quote.author);
        fallbackIndex = (fallbackIndex + 1) % fallbackQuotes.length;
    } finally {
        setTimeout(() => {
            quoteCard.style.opacity = "1";
            refreshQuoteBtn.disabled = false;
        }, 300);
    }
}

function displayQuote(text, author) {
    quoteText.style.opacity = quoteAuthor.style.opacity = "0";

    setTimeout(() => {
        quoteText.textContent = text;
        quoteAuthor.textContent = author;
        quoteText.style.opacity = quoteAuthor.style.opacity = "1";
    }, 300);
}

fetchQuote();
refreshQuoteBtn.addEventListener("click", fetchQuote);

setInterval(fetchQuote, 30000);



const contactForm = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');
const submitBtn = document.getElementById('submitBtn');
const formMessage = document.getElementById('formMessage');

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateName() {
    const err = document.getElementById('nameError');
    if (!nameInput.value.trim()) {
        err.textContent = 'Please enter your name';
        nameInput.classList.add('error');
        return false;
    }
    err.textContent = '';
    nameInput.classList.remove('error');
    return true;
}

function validateEmail() {
    const err = document.getElementById('emailError');
    if (!emailRegex.test(emailInput.value.trim())) {
        err.textContent = 'Invalid email';
        emailInput.classList.add('error');
        return false;
    }
    err.textContent = '';
    emailInput.classList.remove('error');
    return true;
}

function validateMessage() {
    const err = document.getElementById('messageError');
    if (messageInput.value.trim().length < 10) {
        err.textContent = 'Message must be at least 10 characters';
        messageInput.classList.add('error');
        return false;
    }
    err.textContent = '';
    messageInput.classList.remove('error');
    return true;
}

contactForm.addEventListener('submit', async e => {
    e.preventDefault();

    if (!validateName() || !validateEmail() || !validateMessage()) {
        showFormMessage("Fix the errors above", "error");
        return;
    }

    submitBtn.classList.add('loading');

    try {
     
        await fetch("https://jsonplaceholder.typicode.com/posts", {
            method: "POST",
            body: JSON.stringify({
                name: nameInput.value,
                email: emailInput.value,
                message: messageInput.value,
            }),
            headers: { "Content-Type": "application/json" }
        });

        showFormMessage("Thank you! We'll get back to you soon 💜", "success");
        contactForm.reset();
    } catch {
        showFormMessage("Something went wrong. Try later!", "error");
    } finally {
        submitBtn.classList.remove('loading');
    }
});

function showFormMessage(msg, type) {
    formMessage.textContent = msg;
    formMessage.className = `form-message ${type}`;
    formMessage.style.display = "block";
}



function updateContactProgress() {
    let completed = 0;

    if (nameInput.value.trim()) completed++;
    if (emailRegex.test(emailInput.value)) completed++;
    if (messageInput.value.trim().length >= 10) completed++;

    const percent = (completed / 3) * 100;

    const fill = document.getElementById("contactProgress");
    const text = document.getElementById("progressText");

    fill.style.width = percent + "%";
    text.textContent = `${Math.round(percent)}% Complete`;
}

[nameInput, emailInput, messageInput].forEach(input => {
    input.addEventListener("input", updateContactProgress);
});



const scrollTopBtn = document.createElement('button');
scrollTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
scrollTopBtn.className = 'scroll-to-top';

scrollTopBtn.style.cssText = `
    position: fixed;
    bottom: 2rem;
    right: 2rem;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background: linear-gradient(135deg, #FF69B4, #FFB6C1);
    color: white;
    border: none;
    cursor: pointer;
    display: none;
    align-items: center;
    justify-content: center;
    font-size: 1.25rem;
    z-index: 999;
`;

document.body.appendChild(scrollTopBtn);

window.addEventListener("scroll", () => {
    scrollTopBtn.style.display = window.scrollY > 300 ? "flex" : "none";
});

scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});



const newsletterForm = document.getElementById('newsletterForm');
const newsletterEmail = document.getElementById('newsletterEmail');
const newsletterMessage = document.getElementById('newsletterMessage');
const newsletterBtn = document.querySelector('.btn-newsletter');

newsletterForm.addEventListener('submit', async e => {
    e.preventDefault();

    const email = newsletterEmail.value.trim();

    if (!emailRegex.test(email)) {
        showNewsletterMessage("Enter a valid email", "error");
        return;
    }

    newsletterBtn.classList.add('loading');

    
    await new Promise(r => setTimeout(r, 1000));

    showNewsletterMessage("Subscribed successfully! 💜", "success");
    newsletterForm.reset();

    newsletterBtn.classList.remove('loading');
});

function showNewsletterMessage(msg, type) {
    newsletterMessage.textContent = msg;
    newsletterMessage.className = `newsletter-message ${type}`;
    newsletterMessage.style.display = "block";
}

