// assets/js/script.js

document.addEventListener('DOMContentLoaded', () => {

    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });

    // Close mobile menu on link click
    document.querySelectorAll('#mobile-menu a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
        });
    });

    // Sticky Header on Scroll
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('bg-black', 'shadow-lg');
        } else {
            header.classList.remove('bg-black', 'shadow-lg');
        }
    });

    // Countdown Timer
    const countdownDate = new Date("2025-12-31T23:59:59").getTime(); // Set a specific target date
    const countdownElement = document.getElementById('countdown');
    if (countdownElement) {
        const interval = setInterval(() => {
            const now = new Date().getTime();
            const distance = countdownDate - now;

            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            document.getElementById('days').innerText = days < 10 ? '0' + days : days;
            document.getElementById('hours').innerText = hours < 10 ? '0' + hours : hours;
            document.getElementById('minutes').innerText = minutes < 10 ? '0' + minutes : minutes;
            document.getElementById('seconds').innerText = seconds < 10 ? '0' + seconds : seconds;

            if (distance < 0) {
                clearInterval(interval);
                countdownElement.innerHTML = "<div class='text-2xl'>The Event is ON!</div>";
            }
        }, 1000);
    }
    
    // Animated Counters
    const counters = document.querySelectorAll('.counter');
    const speed = 200; 
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const updateCount = () => {
                    const target = +counter.getAttribute('data-target');
                    const count = +counter.innerText;
                    const inc = target / speed;

                    if (count < target) {
                        counter.innerText = Math.ceil(count + inc);
                        setTimeout(updateCount, 10);
                    } else {
                        counter.innerText = target;
                    }
                };
                updateCount();
                observer.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => observer.observe(counter));

    // FAQ Accordion
    const faqQuestions = document.querySelectorAll('.faq-question');
    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const answer = question.nextElementSibling;
            const icon = question.querySelector('i');

            question.parentElement.classList.toggle('active');

            if (answer.style.maxHeight) {
                answer.style.maxHeight = null;
                icon.style.transform = 'rotate(0deg)';
            } else {
                answer.style.maxHeight = answer.scrollHeight + 'px';
                icon.style.transform = 'rotate(180deg)';
            }
        });
    });

    // Gallery Lightbox
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.getElementById('lightbox-close');

    if(lightbox) {
        galleryItems.forEach(item => {
            item.addEventListener('click', e => {
                e.preventDefault();
                lightboxImg.src = item.href;
                lightbox.classList.remove('hidden');
                lightbox.classList.add('flex');
            });
        });

        const closeLightbox = () => {
            lightbox.classList.add('hidden');
            lightbox.classList.remove('flex');
        };
        lightboxClose.addEventListener('click', closeLightbox);
        lightbox.addEventListener('click', e => {
            if(e.target === lightbox) closeLightbox();
        });
    }

    // Booking Form Submission
    const bookingForm = document.getElementById('booking-form');
    const formSuccessMessage = document.getElementById('form-success');
    
    if(bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(bookingForm);
            let isValid = true;
            for (let [name, value] of formData.entries()) {
                if (bookingForm.elements[name].required && !value) {
                   isValid = false;
                   break;
                }
            }

            if(isValid) {
                formSuccessMessage.classList.remove('hidden');
                bookingForm.reset();
                setTimeout(() => {
                    formSuccessMessage.classList.add('hidden');
                }, 5000);
            } else {
                alert('Please fill out all required fields.');
            }
        });
    }
});