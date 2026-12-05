// Powered by Greensock.com gsap/3.15.1/gsap.min.js

// Not every selector exists on every page; GSAP 3 warns about targets it
// cannot find, so only animate what is actually on the page.
function fadeIn(selector, delay) {
    if (document.querySelector(selector)) {
        gsap.from(selector, { duration: 0.75, autoAlpha: 0, delay: delay });
    }
}

fadeIn(".yigal-payoff", 0.2);
fadeIn(".nav", 0.2);
fadeIn(".page-balloon", 0.2);
fadeIn(".tussenkop", 0.2);
fadeIn(".grid", 0.2);

fadeIn(".work-grid", 0.5);
