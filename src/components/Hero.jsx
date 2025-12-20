import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

const Hero = () => {
    return (
        <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <img
                    src="/assets/hero-bg.jpg"
                    alt="Futuristic City"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-[#050a14]/60 via-[#050a14]/80 to-[#050a14]"></div>
            </div>

            {/* Content */}
            <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <span className="inline-block py-1 px-3 rounded-full bg-stardroid-purple/20 border border-stardroid-purple/50 text-stardroid-purple font-medium text-sm mb-6 tracking-wider uppercase">
                        The Path to Progress
                    </span>
                    <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
                        Welcome to <span className="bg-clip-text text-transparent bg-gradient-to-r from-stardroid-purple to-blue-500">Stardroid</span>
                    </h1>
                    <p className="text-xl md:text-2xl text-stardroid-silver/80 mb-10 max-w-2xl mx-auto font-light">
                        Where Creativity Becomes Reality. Experience the future of digital innovation and breathtaking design.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link
                            to="/portfolio"
                            className="group relative px-8 py-4 bg-transparent overflow-hidden rounded-full border border-stardroid-gold/50 text-stardroid-silver font-bold transition-all hover:border-stardroid-gold hover:text-white"
                        >
                            <div className="absolute inset-0 w-0 bg-stardroid-gold transition-all duration-[250ms] ease-out group-hover:w-full opacity-10"></div>
                            <span className="relative flex items-center gap-2">
                                Explore Our Work <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </span>
                        </Link>
                        <Link
                            to="/contact"
                            className="px-8 py-4 rounded-full bg-stardroid-purple hover:bg-stardroid-violet text-white font-bold transition-all shadow-[0_0_20px_rgba(124,58,237,0.3)] hover:shadow-[0_0_30px_rgba(124,58,237,0.5)]"
                        >
                            Start Project
                        </Link>
                    </div>
                </motion.div>
            </div>

            {/* Abstract Decorative Elements */}
            <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-[#050a14] to-transparent z-10 pointer-events-none"></div>
        </section>
    )
}

export default Hero
