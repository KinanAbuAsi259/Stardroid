import { motion } from 'framer-motion'

const About = () => {
    return (
        <section className="py-20 bg-[#050a14] relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                            Who We <span className="text-stardroid-purple">Are</span>
                        </h2>
                        <p className="text-lg text-stardroid-silver/80 leading-relaxed mb-6">
                            Stardroid is not just a digital agency; we are architects of the future. Born from a passion for innovation, we bridge the gap between imagination and reality.
                        </p>
                        <p className="text-lg text-stardroid-silver/80 leading-relaxed mb-8">
                            We specialize in crafting high-performance websites, immersive mobile applications, and brand identities that leave a lasting impact. Our mission is to propel your business into the digital frontier with style and precision.
                        </p>
                        <div className="grid grid-cols-2 gap-6">
                            <div className="p-4 border border-white/10 rounded-lg bg-white/5">
                                <h4 className="text-3xl font-bold text-stardroid-gold mb-1">50+</h4>
                                <p className="text-sm text-stardroid-silver">Projects Completed</p>
                            </div>
                            <div className="p-4 border border-white/10 rounded-lg bg-white/5">
                                <h4 className="text-3xl font-bold text-stardroid-gold mb-1">100%</h4>
                                <p className="text-sm text-stardroid-silver">Client Satisfaction</p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Image/Visual */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative"
                    >
                        <div className="absolute inset-0 bg-stardroid-purple blur-[100px] opacity-20"></div>
                        <div className="relative glass-card rounded-2xl overflow-hidden shadow-2xl border-none">
                            <img
                                src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=1000"
                                alt="Creative Team"
                                className="w-full h-auto object-cover opacity-80 hover:opacity-100 transition-opacity duration-500"
                            />
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}

export default About
