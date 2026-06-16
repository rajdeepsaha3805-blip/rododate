document.addEventListener('DOMContentLoaded', () => {

    // --- GLOBAL: Logo Reset Logic ---
    const logoBtn = document.getElementById('logo-reset');
    if (logoBtn) {
        logoBtn.addEventListener('click', () => {
            localStorage.clear();
            window.location.href = 'index.html';
        });
    }

    // --- GLOBAL: Particles.js Init (Light Love Theme) ---
    if (typeof particlesJS !== 'undefined') {
        particlesJS('particles-js', {
            "particles": {
                "number": { "value": 40, "density": { "enable": true, "value_area": 800 } },
                "color": { "value": ["#ff4b82", "#ff007f", "#ffffff", "#ff9a9e"] },
                "shape": { "type": "circle" },
                "opacity": { "value": 0.6, "random": true },
                "size": { "value": 6, "random": true },
                "line_linked": { "enable": false }, // Disabled for better performance and look
                "move": { "enable": true, "speed": 1.5, "direction": "top", "random": true, "out_mode": "out" }
            },
            "interactivity": {
                "detect_on": "canvas",
                "events": {
                    "onhover": { "enable": true, "mode": "bubble" },
                    "onclick": { "enable": true, "mode": "repulse" },
                    "resize": true
                },
                "modes": {
                    "bubble": { "distance": 150, "size": 8, "duration": 2, "opacity": 1, "speed": 3 },
                    "repulse": { "distance": 150, "duration": 0.4 }
                }
            },
            "retina_detect": true
        });
    }

    // --- GLOBAL: Vanilla Tilt Init (Disabled on mobile for speed) ---
    if (typeof VanillaTilt !== 'undefined' && window.innerWidth > 768) {
        VanillaTilt.init(document.querySelectorAll(".tilt-card"), {
            max: 10,
            speed: 400,
            glare: true,
            "max-glare": 0.15,
            perspective: 1000
        });
    }

    // --- GLOBAL: Magnetic Buttons ---
    const magneticBtns = document.querySelectorAll('.magnetic-btn');
    magneticBtns.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            // Only on non-touch devices
            if (window.innerWidth > 768) {
                const rect = btn.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px) scale(1.05)`;
            }
        });
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = `translate(0px, 0px) scale(1)`;
        });
    });

    // --- PAGE: Index ---
    if (document.body.classList.contains('page-index')) {
        localStorage.clear();

        const noBtn = document.getElementById('no-btn');
        const yesBtn = document.getElementById('yes-btn');
        const funnyMessage = document.getElementById('funny-message');
        
        if (noBtn && yesBtn) {
            let yesScale = 1;
            let moveCount = 0;
            const messages = [
                "Are you sure? 🥺",
                "Think again! 🤔",
                "Don't do this to me! 😭",
                "Fine, I will just hide the button! 😤"
            ];

            const moveNoButton = () => {
                moveCount++;

                if (moveCount > 3) {
                    // Hide the No button after 3 tries and make YES the only option
                    noBtn.style.display = 'none';
                    funnyMessage.textContent = "You have no choice now! Say YES! ❤️🥰";
                    yesScale = 1.5;
                    yesBtn.style.transform = `scale(${yesScale})`;
                    yesBtn.style.boxShadow = "0 0 20px #38ef7d";
                    return;
                }

                const maxX = window.innerWidth - noBtn.offsetWidth - 20;
                const maxY = window.innerHeight - noBtn.offsetHeight - 20;
                
                const randomX = Math.max(20, Math.floor(Math.random() * maxX));
                const randomY = Math.max(20, Math.floor(Math.random() * maxY));
                
                noBtn.style.position = 'fixed';
                noBtn.style.left = `${randomX}px`;
                noBtn.style.top = `${randomY}px`;
                noBtn.style.zIndex = '999';
                
                // Increase YES button size
                yesScale += 0.15;
                yesBtn.style.transform = `scale(${yesScale})`;
                
                // Update message
                funnyMessage.textContent = messages[(moveCount - 1) % messages.length];
            };

            // Mobile-friendly events
            ['mouseover', 'touchstart', 'click'].forEach(evt => {
                noBtn.addEventListener(evt, (e) => {
                    e.preventDefault(); // Prevents click after touch
                    moveNoButton();
                }, { passive: false });
            });

            yesBtn.addEventListener('click', () => {
                localStorage.setItem('hangout_started', 'true');
                window.location.href = 'food.html';
            });
        }
    }

    // --- PAGE PROTECTION LOGIC ---
    if (document.body.classList.contains('protected-page')) {
        if (!localStorage.getItem('hangout_started')) {
            window.location.href = 'index.html';
            return;
        }
    }

    // --- PAGE: Food Selection ---
    if (document.body.classList.contains('page-food')) {
        const foodCards = document.querySelectorAll('.food-card');
        const nextToDatetimeBtn = document.getElementById('next-to-datetime');

        if (foodCards.length > 0) {
            let selectedFood = null;

            foodCards.forEach(card => {
                card.addEventListener('click', () => {
                    foodCards.forEach(c => c.classList.remove('selected'));
                    card.classList.add('selected');
                    selectedFood = card.getAttribute('data-food');
                    
                    nextToDatetimeBtn.removeAttribute('disabled');
                });
            });

            nextToDatetimeBtn.addEventListener('click', () => {
                if (selectedFood) {
                    localStorage.setItem('hangout_food', selectedFood);
                    window.location.href = 'datetime.html';
                }
            });
        }
    }

    // --- PAGE: Date & Time Selection ---
    if (document.body.classList.contains('page-datetime')) {
        if (!localStorage.getItem('hangout_food')) {
            window.location.href = 'food.html';
        }

        const nameInput = document.getElementById('hangout-name');
        const phoneInput = document.getElementById('hangout-phone');
        const dateInput = document.getElementById('hangout-date');
        const timeInput = document.getElementById('hangout-time');
        const nextToCelebrationBtn = document.getElementById('next-to-celebration');

        if (dateInput && timeInput && nameInput && phoneInput) {
            const today = new Date().toISOString().split('T')[0];
            dateInput.setAttribute('min', today);

            const checkInputs = () => {
                if (dateInput.value && timeInput.value && nameInput.value.trim() !== '' && phoneInput.value.trim() !== '') {
                    nextToCelebrationBtn.removeAttribute('disabled');
                } else {
                    nextToCelebrationBtn.setAttribute('disabled', 'true');
                }
            };

            nameInput.addEventListener('input', checkInputs);
            phoneInput.addEventListener('input', checkInputs);
            dateInput.addEventListener('change', checkInputs);
            timeInput.addEventListener('change', checkInputs);

            nextToCelebrationBtn.addEventListener('click', () => {
                localStorage.setItem('hangout_name', nameInput.value.trim());
                localStorage.setItem('hangout_phone', phoneInput.value.trim());
                localStorage.setItem('hangout_date', dateInput.value);
                localStorage.setItem('hangout_time', timeInput.value);
                window.location.href = 'celebration.html';
            });
        }
    }

    // --- PAGE: Celebration ---
    if (document.body.classList.contains('page-celebration')) {
        if (!localStorage.getItem('hangout_date') || !localStorage.getItem('hangout_name')) {
            window.location.href = 'datetime.html';
        }

        const finalName = document.getElementById('final-name');
        const finalPhone = document.getElementById('final-phone');
        const finalFood = document.getElementById('final-food');
        const finalDate = document.getElementById('final-date');
        const finalTime = document.getElementById('final-time');
        const letsGoBtn = document.getElementById('lets-go-btn');

        if (finalName && finalPhone && finalFood && finalDate && finalTime) {
            const userName = localStorage.getItem('hangout_name') || 'Beautiful';
            finalName.textContent = userName;
            finalPhone.textContent = localStorage.getItem('hangout_phone') || 'TBD';
            finalFood.textContent = localStorage.getItem('hangout_food') || 'Surprise!';
            finalDate.textContent = localStorage.getItem('hangout_date') || 'TBD';
            finalTime.textContent = localStorage.getItem('hangout_time') || 'TBD';

            // Fire Confetti
            const duration = 15 * 1000;
            const animationEnd = Date.now() + duration;
            const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0, colors: ['#ff4b82', '#ff007f', '#ffffff', '#ff9a9e'] };

            function randomInRange(min, max) {
                return Math.random() * (max - min) + min;
            }

            const interval = setInterval(function() {
                const timeLeft = animationEnd - Date.now();
                if (timeLeft <= 0) {
                    return clearInterval(interval);
                }
                const particleCount = 50 * (timeLeft / duration);
                confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
                confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
            }, 250);

            // Floating Hearts Animation
            setInterval(() => {
                const heart = document.createElement('div');
                heart.classList.add('heart-float');
                heart.innerHTML = '<i class="fa-solid fa-heart"></i>';
                heart.style.left = Math.random() * 100 + 'vw';
                heart.style.animationDuration = Math.random() * 3 + 2 + 's';
                document.body.appendChild(heart);
                setTimeout(() => {
                    heart.remove();
                }, 5000);
            }, 400);

            if (letsGoBtn) {
                letsGoBtn.addEventListener('click', () => {
                    alert(`See you then, ${userName}! ❤️`);
                });
            }
        }
    }
});
