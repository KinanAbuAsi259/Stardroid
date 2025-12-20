// server/knexfile.js
module.exports = {
  development: {
    client: 'mysql2',
    connection: {
      host: '127.0.0.1',
      user: 'root',      // XAMPP default
      password: '',      // XAMPP default is empty
      database: 'stardroid_db'
    },
    migrations: {
      directory: './migrations'
    }
  }
};