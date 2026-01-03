import { motion } from 'framer-motion';
import { MapPin, ArrowRight, Clock, Star } from 'lucide-react';

export default function Hero() {
    return (
        <section className="hero" id="hero" style={{
            position: 'relative',
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            color: 'white',
            overflow: 'hidden',
            paddingTop: '80px',
        }}>
            {/* Background Image with Overlay */}
            <div className="hero-background" style={{
                position: 'absolute',
                inset: 0,
                zIndex: 0,
            }}>
                <img
                    src="/hero-bg.png"
                    alt="Fresh Groceries"
                    style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                    }}
                />
                <div style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.92) 0%, rgba(22, 163, 74, 0.75) 50%, rgba(15, 23, 42, 0.85) 100%)',
                }}></div>
            </div>

            {/* Animated Decorative Elements */}
            <motion.div
                animate={{
                    y: [0, -20, 0],
                    rotate: [0, 5, 0],
                }}
                transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
                style={{
                    position: 'absolute',
                    top: '15%',
                    right: '10%',
                    width: '120px',
                    height: '120px',
                    borderRadius: '9999px',
                    background: 'linear-gradient(135deg, rgba(249, 115, 22, 0.3) 0%, rgba(249, 115, 22, 0.1) 100%)',
                    backdropFilter: 'blur(20px)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    zIndex: 5,
                }}
            />
            <motion.div
                animate={{
                    y: [0, 15, 0],
                    x: [0, -10, 0],
                }}
                transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
                style={{
                    position: 'absolute',
                    bottom: '20%',
                    right: '20%',
                    width: '80px',
                    height: '80px',
                    borderRadius: '1.5rem',
                    background: 'linear-gradient(135deg, rgba(22, 163, 74, 0.4) 0%, rgba(22, 163, 74, 0.1) 100%)',
                    backdropFilter: 'blur(20px)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    zIndex: 5,
                }}
            />
            <motion.div
                animate={{
                    scale: [1, 1.1, 1],
                    rotate: [0, -3, 0],
                }}
                transition={{
                    duration: 7,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
                style={{
                    position: 'absolute',
                    top: '40%',
                    right: '5%',
                    width: '60px',
                    height: '60px',
                    borderRadius: '1rem',
                    background: 'linear-gradient(135deg, rgba(168, 85, 247, 0.3) 0%, rgba(168, 85, 247, 0.1) 100%)',
                    backdropFilter: 'blur(20px)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    zIndex: 5,
                }}
            />

            {/* Content */}
            <div className="container" style={{ position: 'relative', zIndex: 10 }}>
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                    style={{ maxWidth: '700px' }}
                >
                    {/* Top Badge Row */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                        style={{
                            display: 'flex',
                            flexWrap: 'wrap',
                            gap: '0.75rem',
                            marginBottom: '2rem',
                        }}
                    >
                        <div style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            padding: '0.5rem 1rem',
                            background: 'rgba(255, 255, 255, 0.15)',
                            backdropFilter: 'blur(10px)',
                            borderRadius: '9999px',
                            fontSize: '0.8rem',
                            fontWeight: 600,
                            border: '1px solid rgba(255, 255, 255, 0.2)',
                        }}>
                            <MapPin size={14} />
                            Carsadang Bago II
                        </div>
                        <div style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            padding: '0.5rem 1rem',
                            background: 'rgba(22, 163, 74, 0.3)',
                            backdropFilter: 'blur(10px)',
                            borderRadius: '9999px',
                            fontSize: '0.8rem',
                            fontWeight: 600,
                            border: '1px solid rgba(22, 163, 74, 0.3)',
                        }}>
                            <Clock size={14} />
                            Open 4 AM - 10 PM
                        </div>
                    </motion.div>

                    {/* Main Headline */}
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4, duration: 0.8 }}
                        style={{
                            fontFamily: 'var(--font-display)',
                            fontSize: 'clamp(3rem, 8vw, 5.5rem)',
                            fontWeight: 700,
                            lineHeight: 1.05,
                            marginBottom: '1.5rem',
                            color: 'white',
                        }}
                    >
                        Fresh. Near.
                        <br />
                        <span style={{
                            background: 'linear-gradient(135deg, #22c55e 0%, #86efac 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text',
                        }}>Convenient.</span>
                    </motion.h1>

                    {/* Subtitle */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5, duration: 0.8 }}
                        style={{
                            fontSize: 'clamp(1rem, 2vw, 1.25rem)',
                            lineHeight: 1.7,
                            marginBottom: '2.5rem',
                            color: 'rgba(255, 255, 255, 0.85)',
                            maxWidth: '550px',
                        }}
                    >
                        Why drive 5km to distant markets? We're just 1-3km away with
                        <strong style={{ color: 'white' }}> fresh products daily</strong>.
                        Your neighborhood supermarket is here.
                    </motion.p>

                    {/* CTA Buttons */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6, duration: 0.8 }}
                        style={{
                            display: 'flex',
                            flexWrap: 'wrap',
                            gap: '1rem',
                        }}
                    >
                        <motion.a
                            href="#showcase"
                            whileHover={{ scale: 1.03, y: -2 }}
                            whileTap={{ scale: 0.98 }}
                            style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '0.5rem',
                                padding: '1rem 2rem',
                                background: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
                                color: 'white',
                                fontWeight: 600,
                                fontSize: '1rem',
                                textDecoration: 'none',
                                borderRadius: '9999px',
                                boxShadow: '0 10px 30px rgba(249, 115, 22, 0.4)',
                                transition: 'all 0.3s ease',
                            }}
                        >
                            Explore Our Aisles
                            <ArrowRight size={18} />
                        </motion.a>
                        <motion.a
                            href="#location"
                            whileHover={{ scale: 1.03, y: -2 }}
                            whileTap={{ scale: 0.98 }}
                            style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '0.5rem',
                                padding: '1rem 2rem',
                                background: 'rgba(255, 255, 255, 0.15)',
                                backdropFilter: 'blur(10px)',
                                color: 'white',
                                fontWeight: 600,
                                fontSize: '1rem',
                                textDecoration: 'none',
                                borderRadius: '9999px',
                                border: '1px solid rgba(255, 255, 255, 0.3)',
                                transition: 'all 0.3s ease',
                            }}
                        >
                            Get Directions
                        </motion.a>
                    </motion.div>

                    {/* Trust Badges */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1, duration: 0.8 }}
                        style={{
                            marginTop: '3rem',
                            display: 'flex',
                            flexWrap: 'wrap',
                            gap: '2rem',
                        }}
                    >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <div style={{
                                display: 'flex',
                                gap: '2px',
                            }}>
                                {[1, 2, 3, 4, 5].map(i => (
                                    <Star key={i} size={14} fill="#fbbf24" color="#fbbf24" />
                                ))}
                            </div>
                            <span style={{ fontSize: '0.85rem', opacity: 0.8 }}>5-Star Rated</span>
                        </div>
                        <div style={{
                            fontSize: '0.85rem',
                            opacity: 0.8,
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                        }}>
                            <span style={{
                                width: '8px',
                                height: '8px',
                                borderRadius: '50%',
                                background: '#22c55e',
                                boxShadow: '0 0 10px #22c55e',
                            }}></span>
                            Open Now
                        </div>
                        <div style={{ fontSize: '0.85rem', opacity: 0.8 }}>
                            Trusted by 1000+ Families
                        </div>
                    </motion.div>
                </motion.div>
            </div>

            {/* Bottom Gradient Fade */}
            <div style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                height: '150px',
                background: 'linear-gradient(to top, var(--bg-subtle) 0%, transparent 100%)',
                zIndex: 8,
            }}></div>
        </section>
    );
}
