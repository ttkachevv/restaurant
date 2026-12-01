
const bookingForm = document.getElementById('booking-form');
const formMessage = document.getElementById('form-message');

bookingForm.addEventListener('submit', async function(event) {
    event.preventDefault();

    const name = bookingForm.querySelector('input[type="text"]').value;
    const phone = bookingForm.querySelector('input[type="tel"]').value;
    const date = bookingForm.querySelector('input[type="date"]').value;
    const guests = bookingForm.querySelector('select').value;

    formMessage.textContent = 'Отправляем заявку...';

    try {
        const response = await fetch('/api/bookings', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                name,
                phone,
                date,
                guests
            })
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message);
        }

        formMessage.textContent = result.message;
        bookingForm.reset();

    } catch (error) {
        formMessage.textContent = 'Ошибка отправки. Попробуйте ещё раз.';
        console.error(error);
    }
});


// Анимация появления блоков при прокрутке

const animatedSections = document.querySelectorAll(
    '.section-heading, .experience-content, .feature-card, .menu-card, .contact-card'
);

animatedSections.forEach((element) => {
    element.classList.add('reveal');
});

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

animatedSections.forEach((element) => {
    revealObserver.observe(element);
});
