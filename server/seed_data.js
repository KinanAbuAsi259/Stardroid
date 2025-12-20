const mysql = require('mysql2');

const db = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'stardroid_db'
});

async function seedDatabase() {
    const projects = [
        {
            title: 'Nebula Dashboard',
            category: 'Applications',
            image_url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800',
            description: 'Futuristic analytics dashboard for space missions.',
            link: '#'
        },
        {
            title: 'Orion UI Kit',
            category: 'Designs',
            // Updated image URL to a reliable one (Abstract/Futuristic UI vibe)
            image_url: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800',
            description: 'Comprehensive UI system for dark mode apps.',
            link: '#'
        },
        {
            title: 'Astro Commerce',
            category: 'Websites',
            image_url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
            description: 'E-commerce platform for astro-tourism.',
            link: '#'
        }
    ];

    console.log('Seeding database...');

    for (const p of projects) {
        // Check if exists to avoid duplicates
        const checkQuery = 'SELECT id FROM projects WHERE title = ?';
        db.query(checkQuery, [p.title], (err, results) => {
            if (err) console.error(err);

            if (results.length === 0) {
                const insertQuery = 'INSERT INTO projects (title, category, image_url, description, link) VALUES (?, ?, ?, ?, ?)';
                db.query(insertQuery, [p.title, p.category, p.image_url, p.description, p.link], (err) => {
                    if (err) console.error(`Error inserting ${p.title}:`, err);
                    else console.log(`Inserted: ${p.title}`);
                });
            } else {
                console.log(`Skipped (Already exists): ${p.title}`);
            }
        });
    }

    // Give it a moment to finish async queries then exit (crude but effective for a one-off script)
    setTimeout(() => {
        console.log('Seeding complete.');
        process.exit();
    }, 1000);
}

seedDatabase();
