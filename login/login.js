document.getElementById('loginForm').addEventListener('submit', function(e) {
  e.preventDefault();
  let valid = true;
  document.querySelectorAll('.error-message').forEach(el => el.style.display = 'none');

  const email = document.getElementById('email');
  const pwd = document.getElementById('password');

  // Simple email validation
  if (!email.value.includes('@') || email.value.trim().length < 5) {
    email.nextElementSibling.textContent = 'Enter a valid email.';
    email.nextElementSibling.style.display = 'block';
    valid = false;
  }

  // Password validation
  if (!pwd.value.trim()) {
    pwd.nextElementSibling.textContent = 'Password is required.';
    pwd.nextElementSibling.style.display = 'block';
    valid = false;
  }

  if (valid) {
    alert(`Welcome, ${email.value}!`);
    // Redirect to dashboard page
    window.location.href = '../dashboard/dash.html'; // <-- change this if needed
  }
});

// Toggle password visibility
document.querySelector('.toggle-password').addEventListener('click', function() {
  const pswd = document.getElementById('password');
  const type = pswd.type === 'password' ? 'text' : 'password';
  pswd.type = type;
  this.textContent = type === 'password' ? '👁️' : '🙈';
});
