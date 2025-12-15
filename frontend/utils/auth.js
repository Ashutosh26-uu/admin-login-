document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const twoFactorToken = document.getElementById('twoFactor').value;
    
    try {
        const response = await fetch('http://localhost:5001/api/admin/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password, twoFactorToken })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            localStorage.setItem('adminToken', data.token);
            window.location.href = 'dashboard.html';
        } else {
            document.getElementById('error').textContent = data.error;
        }
    } catch (error) {
        document.getElementById('error').textContent = 'Login failed';
    }
});