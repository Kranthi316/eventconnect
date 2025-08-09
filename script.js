document.addEventListener('DOMContentLoaded', () => {
  const isLoggedIn = false; // change to true to simulate login
  const authLink = document.getElementById('auth-link');
  if (isLoggedIn) {
    authLink.textContent = 'Logout';
    authLink.href = '#';
  }

  const burger = document.querySelector('.burger');
  const navLinks = document.querySelector('.nav-links');

  burger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });
});
