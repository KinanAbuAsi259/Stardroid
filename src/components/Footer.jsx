import { Link } from 'react-router-dom'
import { Facebook, Send, Instagram, Mail, MessageCircle, MessageSquare } from 'lucide-react'

const Footer = () => {
    return (
        <footer className="bg-[#050a14] border-t border-white/10 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {/* Brand */}
                    <div className="space-y-4">
                        <div className="flex items-center gap-2">
                            <img src="/assets/logo.jpg" alt="Logo" className="h-8 w-8 rounded-full border border-stardroid-purple" />
                            <span className="text-2xl font-bold text-white">Stardroid</span>
                        </div>
                        <p className="text-stardroid-silver/60 text-sm leading-relaxed max-w-xs">
                            Innovating tomorrow's digital solutions. Where creativity becomes reality through technology and design.
                        </p>
                    </div>

                    {/* Links */}
                    <div>
                        <h3 className="text-white font-bold mb-6">Quick Links</h3>
                        <ul className="space-y-3 text-stardroid-silver/70">
                            <li><Link to="/" className="hover:text-stardroid-gold transition-colors">Home</Link></li>
                            <li><Link to="/portfolio" className="hover:text-stardroid-gold transition-colors">Portfolio</Link></li>
                            <li><Link to="/about" className="hover:text-stardroid-gold transition-colors">About Us</Link></li>
                            <li><Link to="/contact" className="hover:text-stardroid-gold transition-colors">Contact</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-white font-bold mb-6">Contact Info</h3>
                        <ul className="space-y-4 text-stardroid-silver/70">
                            <li className="flex items-center gap-3">
                                <Mail className="w-5 h-5 text-stardroid-purple" />
                                <a href="mailto:StarDroid2025@hotmail.com" className="hover:text-white transition-colors">StarDroid2025@hotmail.com</a>
                            </li>
                            <li className="flex items-center gap-3">
                                <MessageCircle className="w-5 h-5 text-stardroid-purple" />
                                <a href="https://wa.me/963982057009" className="hover:text-white transition-colors" target="_blank" rel="noopener noreferrer">WhatsApp: +963 982 057 009</a>
                            </li>
                        </ul>
                        <div className="flex gap-3 mt-6 flex-wrap">
                            <a href="https://www.facebook.com/share/1ABQhkJbH3/" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-white/5 hover:bg-blue-600 hover:text-white transition-all" title="Facebook"><Facebook size={18} /></a>
                            <a href="https://t.me/Star_Droid" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-white/5 hover:bg-blue-400 hover:text-white transition-all" title="Telegram"><Send size={18} /></a>
                            <a href="https://www.instagram.com/stardroid_company?igsh=bTNvbDEzbm5odWRr" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-white/5 hover:bg-pink-600 hover:text-white transition-all" title="Instagram"><Instagram size={18} /></a>
                            <a href="https://wa.me/963982057009" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-white/5 hover:bg-green-500 hover:text-white transition-all" title="WhatsApp"><MessageCircle size={18} /></a>
                            <a href="https://whatsapp.com/channel/0029VauMXtk3bbUuYJsBhU0r" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-white/5 hover:bg-green-400 hover:text-white transition-all" title="WhatsApp Channel"><MessageSquare size={18} /></a>
                        </div>
                    </div>
                </div>

                <div className="mt-16 pt-8 border-t border-white/5 text-center text-stardroid-silver/40 text-sm">
                    <p>© 2025 Stardroid Agency. All rights reserved.</p>
                </div>
            </div>
        </footer>
    )
}

export default Footer
