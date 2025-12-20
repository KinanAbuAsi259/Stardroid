/**
 * @param { import("knex").Knex } knex
 */
exports.up = function(knex) {
    return knex.schema.table('projects', (table) => {
      // Adding the missing columns
      table.text('logo_url').nullable();
      table.text('cover_url').nullable();
      table.json('gallery_images').nullable(); // Stores arrays/objects of images
      table.text('source_code_url').nullable();
    });
  };
  
  /**
   * @param { import("knex").Knex } knex
   */
  exports.down = function(knex) {
    return knex.schema.table('projects', (table) => {
      table.dropColumn('logo_url');
      table.dropColumn('cover_url');
      table.dropColumn('gallery_images');
      table.dropColumn('source_code_url');
    });
  };