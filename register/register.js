document.getElementById('registerForm').addEventListener('submit', function(e) {
  e.preventDefault();
  let valid = true;
  document.querySelectorAll('.error-message').forEach(el => el.style.display = 'none');

  const name = document.getElementById('fullName');
  const email = document.getElementById('email');
  const phone = document.getElementById('phone');
  const pwd = document.getElementById('password');

  if (name.value.trim().length < 2) {
    showError(name, 'Please enter your name (min 2 chars).');
    valid = false;
  }
  if (!email.value.includes('@')) {
    showError(email, 'Please enter a valid email.');
    valid = false;
  }
  if (!/^\d{10}$/.test(phone.value.trim())) {
    showError(phone, 'Enter a valid 10-digit phone number.');
    valid = false;
  }
  if (pwd.value.length < 6) {
    showError(pwd, 'Password must be at least 6 characters.');
    valid = false;
  }

  if (valid) {
    alert(`Welcome aboard, ${name.value}!`);
    // Redirect to login page after registration
    window.location.href = '../login/login.html';
  }
});

function showError(input, msg) {
  const err = input.nextElementSibling;
  err.textContent = msg;
  err.style.display = 'block';
}
