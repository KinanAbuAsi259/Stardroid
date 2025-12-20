
exports.seed = async function(knex) {
  // 1. Clear existing data to avoid primary key conflicts
  await knex('projects').del();

  // 2. Insert the data
  await knex('projects').insert([
      {
        title: "Nebula Dashboard",
        category: "Applications",
        image_url:
          "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
        description: "Futuristic analytics dashboard for space missions.",
        link: "#",
      },
      {
        title: "Orion UI Kit",
        category: "Designs",
        // Updated image URL to a reliable one (Abstract/Futuristic UI vibe)
        image_url:
          "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800",
        description: "Comprehensive UI system for dark mode apps.",
        link: "#",
      },
      {
        title: "Astro Commerce",
        category: "Websites",
        image_url:
          "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
        description: "E-commerce platform for astro-tourism.",
        link: "#",
      },
      // ... add the rest of your items here
    ])
    .onConflict("title")
    .ignore(); 
    console.log('Seeding projects completed!');// Prevents duplicates if title is unique
};
