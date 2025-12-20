/**
 * @param { import("knex").Knex } knex
 */
exports.up = async function(knex) {
    const hasTable = await knex.schema.hasTable('users');
    if (!hasTable) {
      return knex.schema.createTable('users', (table) => {
        table.increments('id').primary();
        table.string('email', 255).notNullable().unique();
        table.string('password_hash', 255).notNullable(); // Must match your script
        table.timestamp('created_at').defaultTo(knex.fn.now());
      });
    }
  };
  
  exports.down = function(knex) {
    return knex.schema.dropTableIfExists('users');
  };