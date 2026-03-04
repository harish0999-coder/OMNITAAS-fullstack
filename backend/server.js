require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const bcrypt = require('bcrypt');

const app = express();
app.use(cors());
app.use(bodyParser.json());

const PORT = process.env.PORT || 5000;

// Rate limiting: max 10 login attempts per 15 minutes per IP
const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 10,
    message: { message: 'Too many login attempts. Please try again later.' },
    standardHeaders: true,
    legacyHeaders: false,
});

// Pre-hashed password for 'admin' using bcrypt (hash generated at startup)
let adminPasswordHash = null;

async function initializeHash() {
    adminPasswordHash = await bcrypt.hash('admin', 10);
    console.log('Password hash initialized.');
}

// POST /login - validate credentials
app.post('/login', loginLimiter, async (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({ message: 'Username and password are required.' });
    }

    // Simulated user lookup
    if (username !== 'admin') {
        return res.status(401).json({ message: 'Invalid credentials. Please try again.' });
    }

    try {
        const isMatch = await bcrypt.compare(password, adminPasswordHash);
        if (isMatch) {
            return res.status(200).json({ message: 'Login successful', username });
        } else {
            return res.status(401).json({ message: 'Invalid credentials. Please try again.' });
        }
    } catch (err) {
        console.error('Login error:', err);
        return res.status(500).json({ message: 'Internal server error.' });
    }
});

// Health check
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'ok' });
});

initializeHash().then(() => {
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
});
