const form = document.getElementById('registrationForm');
const message = document.getElementById('message');

form.addEventListener('submit', async e => {
  e.preventDefault();

  const data = {
    username: document.getElementById('username').value.trim(),
    password: document.getElementById('password').value,
    names: document.getElementById('names').value.trim(),
    email: document.getElementById('email').value.trim(),
    address: document.getElementById('address').value.trim(),
    dob: document.getElementById('dob').value
  };

  if (!data.username || !data.password || !data.names || !data.email || !data.address || !data.dob) {
    message.textContent = 'All fields are required';
    return;
  }

  if (data.password.length < 5) {
    message.textContent = 'Password must be at least 5 characters';
    return;
  }

  try {
    const res = await fetch('/api/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });

    const result = await res.json();
    message.textContent = result.message || 'Done';

    if (result.success) {
      form.reset();
    }
  } catch (err) {
    message.textContent = 'Network error';
  }
});
