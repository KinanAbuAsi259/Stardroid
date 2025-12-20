const bcrypt = require('bcrypt');

exports.seed = async function(knex) {
  await knex('users').del();

  const hashedPassword = await bcrypt.hash('admin123', 10);

  await knex('users').insert({
    email: 'admin@stardroid.com',
    password_hash: hashedPassword
  });

  console.log('Seeding admin user completed!');
};