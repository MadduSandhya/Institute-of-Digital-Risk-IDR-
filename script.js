document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Sticky Navbar Scroll Effect
    const header = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 2. Mobile Menu Toggle
    const menuBtn = document.getElementById('menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    
    // SVG Icons for Hamburger and Close
    const iconMenu = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>`;
    const iconClose = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`;

    menuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
        if (mobileMenu.classList.contains('active')) {
            menuBtn.innerHTML = iconClose;
        } else {
            menuBtn.innerHTML = iconMenu;
        }
    });

    // Close mobile menu when a link is clicked
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            menuBtn.innerHTML = iconMenu;
        });
    });

    // 3. Form Submission Simulation
    const form = document.getElementById('contact-form');
    const submitBtn = document.getElementById('submit-btn');

    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Prevent actual page reload
        
        // Save original state
        const originalText = submitBtn.textContent;
        
        // Set to submitting state
        submitBtn.textContent = 'Submitting...';
        submitBtn.disabled = true;
        submitBtn.style.backgroundColor = '#9ca3af'; // Gray color
        submitBtn.style.cursor = 'not-allowed';

        // Simulate network request (1.5 seconds)
        setTimeout(() => {
            // Success state
            submitBtn.textContent = 'Message Sent!';
            submitBtn.style.backgroundColor = '#22c55e'; // Green color
            form.reset(); // Clear the inputs

            // Reset back to normal after 3 seconds
            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                submitBtn.style.backgroundColor = ''; // Reverts to CSS class color
                submitBtn.style.cursor = 'pointer';
            }, 3000);
            
        }, 1500);
    });
});