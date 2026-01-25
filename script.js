/*JavaScript Code*/
//To show the navbar by clicking hamburger icon

const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
hamburger.addEventListener('click', () => 
{
    navLinks.classList.toggle('active');
});