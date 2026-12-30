```javascript
// Select HTML Elements
const buy = document.querySelector('#buyBtn');
const toast = document.querySelector('#toast');
const theme = document.querySelector('#themeBtn');


// Add to Cart Button
buy.addEventListener('click', () => {

    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, 2400);

});


// Theme Toggle Button
theme.addEventListener('click', () => {

    document.body.classList.toggle('light');

    theme.textContent = document.body.classList.contains('light')
        ? '☀'
        : '☾';

});


// Navigation Menu
document.querySelectorAll('nav a').forEach(a => {

    a.addEventListener('click', () => {

        document.querySelector('nav').classList.remove('open');

    });

});


// Scroll Animation
const observer = new IntersectionObserver(entries => {

    entries.forEach(e => {

        if (e.isIntersecting) {

            e.target.style.animation = 'reveal .7s ease both';

        }

    });

}, {
    threshold: 0.15
});


// Observe Sections
document.querySelectorAll(
    '.feature-grid article, .story, .buy'
).forEach(x => observer.observe(x));
```
