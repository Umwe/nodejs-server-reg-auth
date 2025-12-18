const form = document.getElementById('loginForm');
const message = document.getElementById('message');

form.addEventListener('submit', async e => {
  e.preventDefault();

  const data = {
    username: document.getElementById('username').value.trim(),
    password: document.getElementById('password').value
  };

  if (!data.username || !data.password) {
    message.textContent = 'Username and password are required';
    return;
  }

  try {
    const res = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });

    const result = await res.json();

    if (result.success) {
      localStorage.setItem('user', JSON.stringify(result.user));
      window.location.href = '/landing.html';
    } else {
      message.textContent = 'Invalid credentials';
    }
  } catch (err) {
    message.textContent = 'Network error';
  }
});

