document.addEventListener("DOMContentLoaded", () => {
    const counters = document.querySelectorAll('.counter');
    const animationDuration = 2500; // Animation duration in milliseconds (2.5s)

    // Easing function for smooth deceleration (easeOutExpo)
    // This makes the counter start fast and gracefully slow down as it approaches the target
    const easeOutExpo = (t) => {
        return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
    };

    // Function to start counting animation on a single counter element
    const animateCounter = (counter) => {
        const target = +counter.getAttribute('data-target');
        const isFloat = counter.getAttribute('data-decimals') === '1';
        const prefix = counter.getAttribute('data-prefix') || '';
        const suffix = counter.getAttribute('data-suffix') || '';

        // Initialize display to 0 or 0.0 before starting
        counter.innerText = `${prefix}${isFloat ? '0.0' : '0'}${suffix}`;

        let startTime = null;

        const updateCount = (currentTime) => {
            if (!startTime) startTime = currentTime;
            const progress = (currentTime - startTime) / animationDuration;

            if (progress < 1) {
                // Calculate current value based on the easing function
                const currentEasedProgress = easeOutExpo(progress);
                const currentValue = currentEasedProgress * target;

                // Format the number appropriately
                const displayValue = isFloat ? currentValue.toFixed(1) : Math.floor(currentValue);

                counter.innerText = `${prefix}${displayValue}${suffix}`;

                // Request the next frame
                requestAnimationFrame(updateCount);
            } else {
                // Ensure the final target value is perfectly exact when animation ends
                const finalValue = isFloat ? target.toFixed(1) : target;
                counter.innerText = `${prefix}${finalValue}${suffix}`;
            }
        };

        // Start the animation loop
        requestAnimationFrame(updateCount);
    };

    // Use Intersection Observer to start animations only when section is in view
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            // Check if section is visible in the browser viewport
            if (entry.isIntersecting) {
                counters.forEach(counter => animateCounter(counter));
                // Stop observing once animated so it doesn't run twice
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 }); // Triggers when 30% of the section is visible

    const statsSection = document.querySelector('.stats-section');
    if (statsSection && counters.length > 0) {
        observer.observe(statsSection);
    } else if (counters.length > 0) {
        // Fallback: If no stats section wrapper, animate immediately
        counters.forEach(counter => animateCounter(counter));
    }
});
