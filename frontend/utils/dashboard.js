const token = localStorage.getItem('adminToken');
if (!token) {
    window.location.href = 'login.html';
}

async function loadDashboard() {
    try {
        const response = await fetch('http://localhost:5001/api/admin/dashboard', {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        
        const data = await response.json();
        
        document.getElementById('systemHealth').textContent = data.systemHealth;
        document.getElementById('totalPatients').textContent = data.totalPatients;
        document.getElementById('totalDoctors').textContent = data.totalDoctors;
        document.getElementById('activeHospitals').textContent = data.activeHospitals;
        document.getElementById('adminRole').textContent = `Role: ${data.adminRole}`;
    } catch (error) {
        console.error('Failed to load dashboard');
    }
}

loadDashboard();