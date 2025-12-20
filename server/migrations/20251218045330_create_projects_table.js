exports.up = async function(knex) {
    const hasTable = await knex.schema.hasTable('projects');
    if (!hasTable) {
      // We "await" the creation so Knex knows to wait for it
      await knex.schema.createTable('projects', (table) => {
        table.increments('id').primary();
        table.string('title', 255).notNullable();
        table.string('category', 50);
        table.text('description');
        table.text('image_url');
        table.text('link');
        table.timestamp('created_at').defaultTo(knex.fn.now());
      });
    }
  };
  
  exports.down = async function(knex) {
    await knex.schema.dropTableIfExists('projects');
  };