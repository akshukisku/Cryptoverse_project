let toggler = document.querySelector('.menu-icon'); 
let navlist = document.querySelector('.navbar-list'); 
toggler.addEventListener('click', () => {
  navlist.classList.toggle('shownav');  
});