// Sticky Navigation
const header = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const mobileMenu = document.querySelector('.mobile-menu');
const mobileLinks = document.querySelectorAll('.mobile-link');
const bars = document.querySelectorAll('.bar');

hamburger.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
    // Change hamburger color to white when menu is open
    if(mobileMenu.classList.contains('active')){
        bars.forEach(bar => bar.style.backgroundColor = 'var(--white)');
    } else {
        bars.forEach(bar => bar.style.backgroundColor = ''); // reset to CSS
    }
});

mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        bars.forEach(bar => bar.style.backgroundColor = '');
    });
});

// Scroll Reveal Animations
function reveal() {
    var reveals = document.querySelectorAll(".reveal");
    for (var i = 0; i < reveals.length; i++) {
        var windowHeight = window.innerHeight;
        var elementTop = reveals[i].getBoundingClientRect().top;
        var elementVisible = 100;
        
        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add("active");
        }
    }
}
window.addEventListener("scroll", reveal);
reveal(); // Trigger on load

// Number Counter Animation
const counters = document.querySelectorAll('.counter');
const speed = 200;

const runCounters = () => {
    counters.forEach(counter => {
        const updateCount = () => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText;
            const inc = target / speed;

            if (count < target) {
                // Determine precision based on if it's a decimal (like 5.0)
                if(target % 1 !== 0){
                    counter.innerText = (count + inc).toFixed(1);
                } else {
                    counter.innerText = Math.ceil(count + inc);
                }
                setTimeout(updateCount, 20);
            } else {
                // Ensure final value respects decimals if needed
                counter.innerText = target % 1 !== 0 ? target.toFixed(1) : target;
            }
        };
        updateCount();
    });
};

// Intersection Observer to trigger counter when visible
const statsSection = document.querySelector('.stats-section');
let counterStarted = false;

if(statsSection) {
    const observer = new IntersectionObserver((entries) => {
        if(entries[0].isIntersecting && !counterStarted) {
            runCounters();
            counterStarted = true;
        }
    }, { threshold: 0.5 });
    
    observer.observe(statsSection);
}