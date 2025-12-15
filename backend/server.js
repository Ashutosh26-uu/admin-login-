const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const adminRoutes = require('./routes/adminRoutes');

const app = express();
const PORT = process.env.PORT || 5001;

app.use(helmet());
app.use(cors());
app.use(express.json());

app.use('/api/admin', adminRoutes);

app.listen(PORT, () => {
  console.log(`Admin server running on port ${PORT}`);
});