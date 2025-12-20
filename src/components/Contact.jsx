import { motion } from 'framer-motion'
import { Send, Facebook, Mail, MessageCircle, MessageSquare, Instagram } from 'lucide-react'

const Contact = () => {

    // Social links provided by user
    const socialLinks = [
        {
            icon: Facebook,
            label: "Facebook",
            href: "https://www.facebook.com/share/1ABQhkJbH3/",
            color: "hover:text-blue-500"
        },
        {
            icon: Mail,
            label: "Email",
            href: "mailto:StarDroid2025@hotmail.com",
            color: "hover:text-stardroid-gold"
        },
        {
            icon: MessageCircle,
            label: "WhatsApp",
            href: "https://wa.me/963982057009",
            color: "hover:text-green-500"
        },
        {
            icon: MessageSquare,
            label: "WhatsApp Channel",
            href: "https://whatsapp.com/channel/0029VauMXtk3bbUuYJsBhU0r",
            color: "hover:text-green-400"
        },
        {
            icon: Send,
            label: "Telegram",
            href: "https://t.me/Star_Droid",
            color: "hover:text-blue-400"
        },
        {
            icon: Instagram,
            label: "Instagram",
            href: "https://www.instagram.com/stardroid_company?igsh=bTNvbDEzbm5odWRr",
            color: "hover:text-pink-500"
        }
    ];

    const handleSubmit = (e) => {
        e.preventDefault()
        // Logic to send email or save to DB
        alert("Message sent! (Simulation)")
    }

    return (
        <section id="contact" className="py-20 bg-[#050a14] relative">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="glass-card rounded-2xl p-8 md:p-12"
                >
                    <div className="text-center mb-10">
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Connect With <span className="text-stardroid-purple">Us</span></h2>
                        <p className="text-stardroid-silver mb-8">Ready to start your journey? Drop us a message or follow us.</p>

                        <div className="flex justify-center gap-6 flex-wrap">
                            {socialLinks.map((link, index) => (
                                <a
                                    key={index}
                                    href={link.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`text-stardroid-silver transition-colors ${link.color}`}
                                    title={link.label}
                                >
                                    <link.icon size={24} />
                                </a>
                            ))}
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-stardroid-silver text-sm mb-2">Name</label>
                                <input
                                    type="text"
                                    className="w-full bg-[#050a14]/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-stardroid-purple transition-colors"
                                    placeholder="John Doe"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-stardroid-silver text-sm mb-2">Email</label>
                                <input
                                    type="email"
                                    className="w-full bg-[#050a14]/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-stardroid-purple transition-colors"
                                    placeholder="john@example.com"
                                    required
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block text-stardroid-silver text-sm mb-2">Subject</label>
                            <input
                                type="text"
                                className="w-full bg-[#050a14]/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-stardroid-purple transition-colors"
                                placeholder="Project Inquiry"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-stardroid-silver text-sm mb-2">Message</label>
                            <textarea
                                rows="4"
                                className="w-full bg-[#050a14]/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-stardroid-purple transition-colors"
                                placeholder="Tell us about your idea..."
                                required
                            ></textarea>
                        </div>
                        <div className="text-center">
                            <button
                                type="submit"
                                className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-gradient-to-r from-stardroid-purple to-indigo-600 text-white font-bold shadow-lg hover:shadow-stardroid-purple/50 transition-all hover:-translate-y-1"
                            >
                                Send Message <Send size={18} />
                            </button>
                        </div>
                    </form>
                </motion.div>
            </div>
        </section>
    )
}

export default Contact
