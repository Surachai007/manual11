// Initialize Intersection Observer for scroll animations
document.addEventListener('DOMContentLoaded', () => {
    // Select all elements with the 'fade-in-up' class
    const animatedElements = document.querySelectorAll('.fade-in-up');

    // Create the observer
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            // If the element is visible
            if (entry.isIntersecting) {
                // Add the 'visible' class to trigger animation
                entry.target.classList.add('visible');
                // Unobserve the element so animation only plays once
                observer.unobserve(entry.target);
            }
        });
    }, {
        // Trigger animation when element is 10% visible
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    });

    // Observe each element
    animatedElements.forEach(element => {
        observer.observe(element);
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});
