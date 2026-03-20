require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const connectDB = require('./config/db');

connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth',   require('./routes/auth'));
app.use('/api/resume', require('./routes/resume'));
app.use('/api/jobs',   require('./routes/jobs'));

// Serve React frontend build (production only)
const distPath = path.join(__dirname, '../frontend/dist');
if (require('fs').existsSync(distPath)) {
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
        res.sendFile(path.join(distPath, 'index.html'));
    });
} else {
    console.log('Info: No frontend/dist found. In development, use Vite on port 5173.');
}

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
    console.log(`✅ Server running on http://localhost:${PORT}`);
});
