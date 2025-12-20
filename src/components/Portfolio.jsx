import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ExternalLink, X, Github, Globe } from 'lucide-react'

const Portfolio = () => {
    const [projects, setProjects] = useState([])
    const [filter, setFilter] = useState('All')
    const [loading, setLoading] = useState(true)
    const [selectedProject, setSelectedProject] = useState(null)

    useEffect(() => {
        fetchProjects()
    }, [])

    const fetchProjects = async () => {
        setLoading(true)
        try {
            const response = await fetch('http://localhost:5000/api/projects')
            const data = await response.json()

            if (Array.isArray(data) && data.length > 0) {
                setProjects(data)
            } else {
                // Fallback mock data if DB is empty
                setProjects([
                    { id: 1, title: 'Nebula Dashboard', category: 'Applications', image_url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800', description: 'Futuristic analytics dashboard for space missions.', link: '#' },
                    { id: 2, title: 'Orion UI Kit', category: 'Designs', image_url: 'https://images.unsplash.com/photo-1558655146-d09347e0c766?auto=format&fit=crop&q=80&w=800', description: 'Comprehensive UI system for dark mode apps.', link: '#' },
                    { id: 3, title: 'Astro Commerce', category: 'Websites', image_url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800', description: 'E-commerce platform for astro-tourism.', link: '#' },
                ])
            }
        } catch (error) {
            console.error('Error fetching projects:', error)
            // Fallback mock data on error
            setProjects([
                { id: 1, title: 'Nebula Dashboard (Demo)', category: 'Applications', image_url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800', description: 'Futuristic analytics dashboard for space missions.', link: '#' },
            ])
        }
        setLoading(false)
    }

    const filteredProjects = filter === 'All'
        ? projects
        : projects.filter(p => p.category === filter)

    const categories = ['All', 'Applications', 'Websites', 'Designs']

    return (
        <section id="portfolio" className="py-20 bg-[#050a14] relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Our <span className="text-stardroid-purple">Creations</span></h2>
                    <div className="h-1 w-20 bg-stardroid-purple mx-auto rounded-full"></div>
                </div>

                {/* Filter Tabs */}
                <div className="flex justify-center flex-wrap gap-4 mb-12">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setFilter(cat)}
                            className={`px-6 py-2 rounded-full border transition-all duration-300 ${filter === cat
                                ? 'bg-stardroid-purple border-stardroid-purple text-white shadow-[0_0_15px_rgba(124,58,237,0.5)]'
                                : 'bg-transparent border-stardroid-silver/20 text-stardroid-silver hover:border-stardroid-purple hover:text-white'
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <AnimatePresence mode='popLayout'>
                        {filteredProjects.map((project) => (
                            <motion.div
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                key={project.id}
                                className="group relative cursor-pointer"
                                onClick={() => setSelectedProject(project)}
                            >
                                <div className="glass-card rounded-xl overflow-hidden h-80 relative">
                                    <img
                                        src={project.image_url}
                                        alt={project.title}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#050a14] to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>

                                    <div className="absolute bottom-0 left-0 p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                        <span className="text-stardroid-gold text-xs font-bold uppercase tracking-wider mb-2 block">{project.category}</span>
                                        <h3 className="text-xl font-bold text-white mb-1">{project.title}</h3>
                                        <p className="text-stardroid-silver/70 text-sm line-clamp-2">{project.description}</p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>

                {loading && <p className="text-center text-stardroid-silver mt-10">Loading projects...</p>}
            </div>

            {/* Modal */}
            <AnimatePresence>
                {selectedProject && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
                        onClick={() => setSelectedProject(null)}
                    >
                        <motion.div
                            initial={{ y: 50, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: 50, opacity: 0 }}
                            className="bg-[#112240] border border-white/10 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl custom-scrollbar"
                            onClick={e => e.stopPropagation()}
                        >
                            <div className="relative h-64 md:h-80">
                                <img
                                    src={selectedProject.cover_url || selectedProject.image_url}
                                    alt={selectedProject.title}
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#112240] to-transparent"></div>
                                <button
                                    onClick={() => setSelectedProject(null)}
                                    className="absolute top-4 right-4 p-2 bg-black/50 hover:bg-stardroid-purple rounded-full text-white transition-colors z-10"
                                >
                                    <X size={20} />
                                </button>

                                {/* Logo & Title Overlay */}
                                <div className="absolute bottom-0 left-0 p-8 w-full">
                                    <div className="flex items-end gap-4">
                                        {selectedProject.logo_url && (
                                            <div className="w-20 h-20 bg-[#050a14] rounded-xl p-2 border border-white/10 shadow-lg flex items-center justify-center">
                                                <img src={selectedProject.logo_url} alt="Logo" className="w-full h-full object-contain" />
                                            </div>
                                        )}
                                        <div>
                                            <span className="text-stardroid-gold text-xs font-bold uppercase tracking-wider mb-2 block">{selectedProject.category}</span>
                                            <h3 className="text-3xl md:text-5xl font-bold text-white">{selectedProject.title}</h3>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="p-8">
                                <div className="flex flex-wrap gap-4 mb-8">
                                    {selectedProject.link && (
                                        <a
                                            href={selectedProject.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center gap-2 px-6 py-3 rounded-full bg-stardroid-purple hover:bg-stardroid-violet text-white font-bold transition-all hover:scale-105"
                                        >
                                            <Globe size={18} /> Visit Project
                                        </a>
                                    )}
                                    {selectedProject.source_code_url && (
                                        <a
                                            href={selectedProject.source_code_url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold transition-all hover:scale-105"
                                        >
                                            <Github size={18} /> Source Code
                                        </a>
                                    )}
                                </div>

                                <div className="prose prose-invert max-w-none text-stardroid-silver mb-10">
                                    <p className="text-lg leading-relaxed whitespace-pre-line">{selectedProject.description}</p>
                                </div>

                                {/* Gallery Grid */}
                                {selectedProject.gallery_images && selectedProject.gallery_images.length > 0 && (
                                    <div className="mt-10">
                                        <h4 className="text-white font-bold text-xl mb-6 flex items-center gap-2">
                                            Project Gallery
                                            <span className="h-px bg-white/10 flex-grow ml-4"></span>
                                        </h4>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            {selectedProject.gallery_images.map((img, idx) => (
                                                <div key={idx} className="rounded-lg overflow-hidden border border-white/5 h-64">
                                                    <img src={img} alt={`Gallery ${idx}`} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    )
}

export default Portfolio
