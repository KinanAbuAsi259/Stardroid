const mysql = require('mysql2');
const bcrypt = require('bcrypt');

const db = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'stardroid_db'
});

async function resetAdmin() {
    const password = 'admin123';
    const hashedPassword = await bcrypt.hash(password, 10);

    // Check if user exists, if so update, else insert
    db.query('SELECT * FROM users WHERE email = ?', ['admin@stardroid.com'], (err, results) => {
        if (err) {
            console.error(err);
            process.exit(1);
        }

        if (results.length > 0) {
            // Update
            db.query('UPDATE users SET password_hash = ? WHERE email = ?', [hashedPassword, 'admin@stardroid.com'], (err) => {
                if (err) console.error(err);
                else console.log('Admin password updated successfully to: admin123');
                process.exit();
            });
        } else {
            // Insert
            db.query('INSERT INTO users (email, password_hash) VALUES (?, ?)', ['admin@stardroid.com', hashedPassword], (err) => {
                if (err) console.error(err);
                else console.log('Admin user created successfully with password: admin123');
                process.exit();
            });
        }
    });
}

resetAdmin();
