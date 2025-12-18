const userInfo = document.getElementById('userInfo');
const user = JSON.parse(localStorage.getItem('user'));

if (user) {
  userInfo.innerHTML = `
    <p><strong>Username:</strong> ${user.username}</p>
    <p><strong>Names:</strong> ${user.names}</p>
    <p><strong>Email:</strong> ${user.email}</p>
    <p><strong>Address:</strong> ${user.address}</p>
    <p><strong>Date of Birth:</strong> ${user.dob}</p>
  `;
} else {
  window.location.href = '/login.html';
}

