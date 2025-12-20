import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { Trash2, Plus, Image as ImageIcon, Link as LinkIcon, LogOut } from 'lucide-react'

const AdminDashboard = () => {
    const { user, logout } = useAuth()
    const [projects, setProjects] = useState([])
    const [loading, setLoading] = useState(true)
    const [uploading, setUploading] = useState(false)
    const [formData, setFormData] = useState({
        title: '',
        category: 'Applications',
        description: '',
        link: '',
        source_code_url: ''
    })
    const [files, setFiles] = useState({
        image: null,
        logo: null,
        cover: null,
        gallery: null
    })

    useEffect(() => {
        fetchProjects()
    }, [])

    const fetchProjects = async () => {
        try {
            const response = await fetch('http://localhost:5000/api/projects')
            const data = await response.json()
            if (Array.isArray(data)) setProjects(data)
        } catch (error) {
            console.error('Error fetching projects:', error)
        } finally {
            setLoading(false)
        }
    }

    const handleLogout = () => {
        logout()
    }

    const handleInputChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    const handleFileChange = (e) => {
        const { name, files: selectedFiles } = e.target
        if (name === 'gallery') {
            setFiles(prev => ({ ...prev, [name]: selectedFiles }))
        } else {
            setFiles(prev => ({ ...prev, [name]: selectedFiles[0] }))
        }
    }

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm("Are you sure you want to delete this project?")
        if (confirmDelete) {
            const token = localStorage.getItem('token')
            try {
                const response = await fetch(`http://localhost:5000/api/projects/${id}`, {
                    method: 'DELETE',
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                })

                if (response.ok) {
                    setProjects(prev => prev.filter(p => p.id !== id))
                } else {
                    const data = await response.json()
                    alert("Error deleting project: " + (data.error || 'Unknown error'))
                }
            } catch (error) {
                console.error(error)
                alert("Error deleting project")
            }
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setUploading(true)

        const token = localStorage.getItem('token')

        try {
            const data = new FormData()
            data.append('title', formData.title)
            data.append('category', formData.category)
            data.append('description', formData.description)
            data.append('link', formData.link)
            data.append('source_code_url', formData.source_code_url)

            if (files.image) data.append('image', files.image)
            if (files.logo) data.append('logo', files.logo)
            if (files.cover) data.append('cover', files.cover)

            if (files.gallery) {
                for (let i = 0; i < files.gallery.length; i++) {
                    data.append('gallery', files.gallery[i])
                }
            }

            const response = await fetch('http://localhost:5000/api/projects', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`
                    // Do NOT set Content-Type header when sending FormData, 
                    // fetch will set it correctly with boundary
                },
                body: data
            })

            if (!response.ok) {
                const errorData = await response.json()
                throw new Error(errorData.error || 'Failed to add project')
            }

            const newProject = await response.json()
            setProjects([newProject, ...projects])

            // Reset form
            setFormData({
                title: '',
                category: 'Applications',
                description: '',
                link: '',
                source_code_url: ''
            })
            setFiles({
                image: null,
                logo: null,
                cover: null,
                gallery: null
            })
            // Reset file inputs manually if needed or via key
            e.target.reset()

        } catch (error) {
            alert(`Error: ${error.message}`)
        }

        setUploading(false)
    }

    return (
        <div className="min-h-screen bg-[#050a14] pt-24 pb-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">

                {/* Header */}
                <div className="flex justify-between items-center mb-10">
                    <div>
                        <h1 className="text-3xl font-bold text-white">Dashboard</h1>
                        <p className="text-stardroid-silver">Welcome back, {user?.email}</p>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white transition-all border border-red-500/20"
                    >
                        <LogOut size={18} /> Logout
                    </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Add Project Form */}
                    <div className="lg:col-span-1">
                        <div className="glass-card p-6 rounded-xl border border-white/10 sticky top-24">
                            <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                                <Plus className="text-stardroid-gold" /> Add New Project
                            </h2>
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div>
                                    <label className="block text-stardroid-silver text-xs mb-1">Project Title</label>
                                    <input
                                        type="text"
                                        name="title"
                                        value={formData.title}
                                        onChange={handleInputChange}
                                        className="w-full bg-[#050a14] border border-white/10 rounded-lg p-3 text-white focus:border-stardroid-purple outline-none"
                                        placeholder="E.g. Galaxy App"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="block text-stardroid-silver text-xs mb-1">Category</label>
                                    <select
                                        name="category"
                                        value={formData.category}
                                        onChange={handleInputChange}
                                        className="w-full bg-[#050a14] border border-white/10 rounded-lg p-3 text-white focus:border-stardroid-purple outline-none"
                                    >
                                        <option value="Applications">Applications</option>
                                        <option value="Websites">Websites</option>
                                        <option value="Designs">Designs</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-stardroid-silver text-xs mb-1">Project Image (Required)</label>
                                    <div className="relative">
                                        <ImageIcon className="absolute left-3 top-3 text-stardroid-silver w-4 h-4" />
                                        <input
                                            type="file"
                                            name="image"
                                            onChange={handleFileChange}
                                            className="w-full bg-[#050a14] border border-white/10 rounded-lg pl-10 p-3 text-white focus:border-stardroid-purple outline-none file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-stardroid-purple file:text-white hover:file:bg-stardroid-violet"
                                            accept="image/*"
                                            required
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-stardroid-silver text-xs mb-1">Logo (Optional)</label>
                                    <input
                                        type="file"
                                        name="logo"
                                        onChange={handleFileChange}
                                        className="w-full bg-[#050a14] border border-white/10 rounded-lg p-3 text-white focus:border-stardroid-purple outline-none file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-white/10 file:text-white hover:file:bg-white/20"
                                        accept="image/*"
                                    />
                                </div>

                                <div>
                                    <label className="block text-stardroid-silver text-xs mb-1">Cover Image (Optional)</label>
                                    <input
                                        type="file"
                                        name="cover"
                                        onChange={handleFileChange}
                                        className="w-full bg-[#050a14] border border-white/10 rounded-lg p-3 text-white focus:border-stardroid-purple outline-none file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-white/10 file:text-white hover:file:bg-white/20"
                                        accept="image/*"
                                    />
                                </div>

                                <div>
                                    <label className="block text-stardroid-silver text-xs mb-1">Gallery Images (Multiple)</label>
                                    <input
                                        type="file"
                                        name="gallery"
                                        onChange={handleFileChange}
                                        className="w-full bg-[#050a14] border border-white/10 rounded-lg p-3 text-white focus:border-stardroid-purple outline-none file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-white/10 file:text-white hover:file:bg-white/20"
                                        accept="image/*"
                                        multiple
                                    />
                                </div>

                                <div>
                                    <label className="block text-stardroid-silver text-xs mb-1">Source Code URL (Optional)</label>
                                    <input
                                        type="url"
                                        name="source_code_url"
                                        value={formData.source_code_url}
                                        onChange={handleInputChange}
                                        className="w-full bg-[#050a14] border border-white/10 rounded-lg p-3 text-white focus:border-stardroid-purple outline-none"
                                        placeholder="https://github.com/..."
                                    />
                                </div>

                                <div>
                                    <label className="block text-stardroid-silver text-xs mb-1">Description</label>
                                    <textarea
                                        name="description"
                                        value={formData.description}
                                        onChange={handleInputChange}
                                        rows="3"
                                        className="w-full bg-[#050a14] border border-white/10 rounded-lg p-3 text-white focus:border-stardroid-purple outline-none"
                                        placeholder="Short description..."
                                        required
                                    ></textarea>
                                </div>

                                <div>
                                    <label className="block text-stardroid-silver text-xs mb-1">Project Link (Optional)</label>
                                    <div className="relative">
                                        <LinkIcon className="absolute left-3 top-3 text-stardroid-silver w-4 h-4" />
                                        <input
                                            type="url"
                                            name="link"
                                            value={formData.link}
                                            onChange={handleInputChange}
                                            className="w-full bg-[#050a14] border border-white/10 rounded-lg pl-10 p-3 text-white focus:border-stardroid-purple outline-none"
                                            placeholder="https://..."
                                        />
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    disabled={uploading}
                                    className="w-full py-3 bg-stardroid-purple hover:bg-stardroid-violet text-white font-bold rounded-lg shadow-lg hover:shadow-stardroid-purple/30 transition-all disabled:opacity-50"
                                >
                                    {uploading ? 'Adding...' : 'Publish Project'}
                                </button>
                            </form>
                        </div>
                    </div>

                    {/* Project List */}
                    <div className="lg:col-span-2">
                        <h2 className="text-xl font-bold text-white mb-6">Existing Projects ({projects.length})</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {projects.map((project) => (
                                <div key={project.id} className="glass-card rounded-lg overflow-hidden group border border-white/5 hover:border-stardroid-purple/30 transition-colors">
                                    <div className="h-40 overflow-hidden relative">
                                        <img src={project.image_url} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                        <div className="absolute top-2 right-2 flex gap-2">
                                            <span className="bg-black/60 backdrop-blur-sm text-stardroid-gold text-xs px-2 py-1 rounded">
                                                {project.category}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="p-4">
                                        <h3 className="text-white font-bold text-lg mb-1">{project.title}</h3>
                                        <p className="text-stardroid-silver/60 text-sm line-clamp-2 mb-4">{project.description}</p>

                                        <div className="flex justify-between items-center pt-4 border-t border-white/5">
                                            <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-xs text-stardroid-purple hover:text-white transition-colors truncate max-w-[150px]">
                                                {project.link || '#NoLink'}
                                            </a>
                                            <button
                                                onClick={() => handleDelete(project.id)}
                                                className="text-red-400 hover:text-red-300 p-2 hover:bg-red-500/10 rounded-full transition-colors"
                                                title="Delete Project"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}

                            {projects.length === 0 && !loading && (
                                <div className="col-span-full py-10 text-center text-stardroid-silver/40">
                                    <p>No projects found. Add one to see it here.</p>
                                </div>
                            )}
                        </div>
                    </div>

                </div>
            </div>
        </div>
    )
}

export default AdminDashboard
