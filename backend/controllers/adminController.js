const { login } = require('../auth/adminAuth');

const adminLogin = async (req, res) => {
  try {
    const { email, password, twoFactorToken } = req.body;
    const token = await login(email, password, twoFactorToken);
    res.json({ token, message: 'Login successful' });
  } catch (error) {
    res.status(401).json({ error: error.message });
  }
};

const getDashboard = (req, res) => {
  const dashboardData = {
    systemHealth: 'Good',
    totalPatients: 1250,
    totalDoctors: 85,
    activeHospitals: 12,
    adminRole: req.admin.role
  };
  res.json(dashboardData);
};

const getSystemStats = (req, res) => {
  res.json({
    activeSessions: 45,
    alerts: 2,
    aiModelStatus: 'Running',
    lastBackup: new Date().toISOString()
  });
};

module.exports = { adminLogin, getDashboard, getSystemStats };