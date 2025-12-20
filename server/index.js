require('dotenv').config();
const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const path = require('path');
const multer = require('multer');

const app = express();
app.use(cors());
app.use(express.json());

// Serve static files from 'uploads' directory
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

const PORT = 5000;
const SECRET_KEY = process.env.JWT_SECRET || 'stardroid_secret_key_123';

// Configure Multer for file uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        // Ensure uploads directory exists (you might want to create it programmatically or manually)
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, uniqueSuffix + path.extname(file.originalname));
    }
});

const upload = multer({ storage: storage });

// Database Connection
const db = mysql.createPool({
    host: 'localhost',
    user: 'root',      // Default XAMPP user
    password: '',      // Default XAMPP password (empty)
    database: 'stardroid_db',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

db.getConnection((err, connection) => {
    if (err) {
        console.error('Error connecting to MySQL:', err);
    } else {
        console.log('Connected to MySQL Database');
        connection.release();
    }
});

// Middleware to verify JWT
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) return res.sendStatus(401);

    jwt.verify(token, SECRET_KEY, (err, user) => {
        if (err) return res.sendStatus(403);
        req.user = user;
        next();
    });
};

/* --- Routes --- */

// Login
app.post('/api/login', (req, res) => {
    const { email, password } = req.body;

    const query = 'SELECT * FROM users WHERE email = ?';
    db.query(query, [email], async (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        if (results.length === 0) return res.status(401).json({ error: 'User not found' });

        const user = results[0];
        // For simplicity in this demo, functionality to register proper hashed password is assumed outside
        // Here we compare against the stored hash
        const match = await bcrypt.compare(password, user.password_hash);

        if (match) {
            const token = jwt.sign({ id: user.id, email: user.email }, SECRET_KEY, { expiresIn: '2h' });
            res.json({ token, user: { email: user.email } });
        } else {
            res.status(401).json({ error: 'Invalid credentials' });
        }
    });
});

// Helper to create initial admin if not exists (Dev utility)
app.post('/api/setup-admin', async (req, res) => {
    const { email, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);

    const query = 'INSERT INTO users (email, password_hash) VALUES (?, ?)';
    db.query(query, [email, hashedPassword], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: 'Admin created successfully' });
    });
});

// Get Projects
app.get('/api/projects', (req, res) => {
    const query = 'SELECT * FROM projects ORDER BY created_at DESC';
    db.query(query, (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
});

// Add Project (Protected)
// Handle multiple file uploads
const projectUploads = upload.fields([
    { name: 'image', maxCount: 1 },
    { name: 'logo', maxCount: 1 },
    { name: 'cover', maxCount: 1 },
    { name: 'gallery', maxCount: 10 }
]);

app.post('/api/projects', authenticateToken, projectUploads, (req, res) => {
    const { title, category, description, link, source_code_url } = req.body;

    // Helper to get URL
    const getUrl = (files, fieldName) => {
        if (files && files[fieldName] && files[fieldName][0]) {
            return `http://localhost:5000/uploads/${files[fieldName][0].filename}`;
        }
        return '';
    };

    // Helper for gallery
    const getGalleryUrls = (files) => {
        if (files && files['gallery']) {
            return JSON.stringify(files['gallery'].map(file => `http://localhost:5000/uploads/${file.filename}`));
        }
        return JSON.stringify([]);
    };

    const image_url = getUrl(req.files, 'image');
    const logo_url = getUrl(req.files, 'logo');
    const cover_url = getUrl(req.files, 'cover');
    const gallery_images = getGalleryUrls(req.files);

    const query = 'INSERT INTO projects (title, category, image_url, description, link, logo_url, cover_url, gallery_images, source_code_url) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)';

    db.query(query, [title, category, image_url, description, link, logo_url, cover_url, gallery_images, source_code_url], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });

        // Fetch the created item to return it
        db.query('SELECT * FROM projects WHERE id = ?', [result.insertId], (err, rows) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json(rows[0]);
        });
    });
});

// Delete Project (Protected)
app.delete('/api/projects/:id', authenticateToken, (req, res) => {
    const { id } = req.params;
    const query = 'DELETE FROM projects WHERE id = ?';

    db.query(query, [id], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: 'Project deleted' });
    });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
