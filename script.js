document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Scroll Reveal Animations (Intersection Observer)
    const revealElements = document.querySelectorAll('.reveal-up, .reveal-down, .reveal-left, .reveal-right, .fade-in');
    
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target); // Reveal only once
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // Handle Hero Elements specifically for immediate load effect
    setTimeout(() => {
        document.querySelector('.main-header').classList.add('is-visible');
        const heroElements = document.querySelectorAll('.hero .fade-in, .hero .reveal-up');
        heroElements.forEach(el => el.classList.add('is-visible'));
    }, 100);


    // 2. Animated Counter for Stats
    const statsSection = document.getElementById('stats-section');
    const counters = document.querySelectorAll('.counter');
    let hasCounted = false;

    const counterOptions = {
        threshold: 0.5,
        rootMargin: "0px"
    };

    const runCounters = () => {
        counters.forEach(counter => {
            counter.innerText = '0';
            const updateCounter = () => {
                const target = +counter.getAttribute('data-target');
                const count = +counter.innerText;
                
                // Adaptive increment based on target size
                const increment = target / 40; 

                if (count < target) {
                    counter.innerText = Math.ceil(count + increment);
                    setTimeout(updateCounter, 40);
                } else {
                    counter.innerText = target;
                }
            };
            updateCounter();
        });
    };

    const statsObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasCounted) {
                runCounters();
                hasCounted = true; // Ensure it only runs once
                observer.unobserve(entry.target);
            }
        });
    }, counterOptions);

    if (statsSection) {
        statsObserver.observe(statsSection);
    }
});
