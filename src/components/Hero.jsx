import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, ArrowRight, Clock, Star, Users } from 'lucide-react';

export default function Hero() {
    const [showScrollIndicator, setShowScrollIndicator] = useState(true);

    useEffect(() => {
        const handleScroll = () => {
            // Hide scroll indicator after scrolling 100px
            setShowScrollIndicator(window.scrollY < 100);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <section className="hero" id="hero" style={{
            position: 'relative',
            minHeight: '100vh',
            height: '100vh',
            display: 'flex',
            alignItems: 'center',
            color: 'white',
            overflow: 'hidden',
            marginTop: 0,
        }}>
            {/* Background Image with Overlay */}
            <div className="hero-background" style={{
                position: 'absolute',
                inset: 0,
                zIndex: 0,
            }}>
                <img
                    src="/hero-bg-new.jpeg"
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

            {/* Animated Floating Badges */}
            {/* 100% Fresh - Desktop Only */}
            <motion.div
                className="floating-badge-desktop"
                animate={{
                    y: [0, -20, 0],
                    rotate: [0, 3, 0],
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
                    width: '140px',
                    height: '140px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, rgba(22, 163, 74, 0.25) 0%, rgba(34, 197, 94, 0.15) 100%)',
                    backdropFilter: 'blur(20px)',
                    border: '2px solid rgba(255, 255, 255, 0.2)',
                    boxShadow: '0 8px 32px rgba(22, 163, 74, 0.2)',
                    zIndex: 5,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '1rem',
                    cursor: 'default',
                }}
            >
                <div style={{ fontSize: '2.5rem', marginBottom: '0.25rem' }}>🥬</div>
                <div style={{
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    color: 'white',
                    textAlign: 'center',
                    lineHeight: 1.2,
                    textShadow: '0 2px 4px rgba(0,0,0,0.2)'
                }}>
                    100%<br />Fresh
                </div>
            </motion.div>
            {/* Near You - Shows on Mobile */}
            <motion.div
                className="floating-badge-mobile-right"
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
                    width: '110px',
                    height: '110px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.25) 0%, rgba(96, 165, 250, 0.15) 100%)',
                    backdropFilter: 'blur(20px)',
                    border: '2px solid rgba(255, 255, 255, 0.2)',
                    boxShadow: '0 8px 32px rgba(59, 130, 246, 0.2)',
                    zIndex: 5,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '1rem',
                    cursor: 'default',
                }}
            >
                <div style={{ fontSize: '2rem', marginBottom: '0.25rem' }}>📍</div>
                <div style={{
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    color: 'white',
                    textAlign: 'center',
                    lineHeight: 1.2,
                    textShadow: '0 2px 4px rgba(0,0,0,0.2)'
                }}>
                    Near<br />You
                </div>
            </motion.div>
            {/* Best Prices - Desktop Only */}
            <motion.div
                className="floating-badge-desktop"
                animate={{
                    scale: [1, 1.08, 1],
                    rotate: [0, -5, 0],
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
                    width: '95px',
                    height: '95px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, rgba(249, 115, 22, 0.25) 0%, rgba(251, 146, 60, 0.15) 100%)',
                    backdropFilter: 'blur(20px)',
                    border: '2px solid rgba(255, 255, 255, 0.2)',
                    boxShadow: '0 8px 32px rgba(249, 115, 22, 0.2)',
                    zIndex: 5,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '0.75rem',
                    cursor: 'default',
                }}
            >
                <div style={{ fontSize: '1.75rem', marginBottom: '0.2rem' }}>🏷️</div>
                <div style={{
                    fontSize: '0.65rem',
                    fontWeight: 700,
                    color: 'white',
                    textAlign: 'center',
                    lineHeight: 1.2,
                    textShadow: '0 2px 4px rgba(0,0,0,0.2)'
                }}>
                    Best<br />Prices
                </div>
            </motion.div>

            {/* Left Side Floating Badges */}
            {/* Open Daily - Shows on Mobile */}
            <motion.div
                className="floating-badge-mobile-left"
                animate={{
                    y: [0, -15, 0],
                    rotate: [0, 4, 0],
                }}
                transition={{
                    duration: 9,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
                style={{
                    position: 'absolute',
                    top: '12%',
                    left: '8%',
                    width: '115px',
                    height: '115px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, rgba(168, 85, 247, 0.25) 0%, rgba(192, 132, 252, 0.15) 100%)',
                    backdropFilter: 'blur(20px)',
                    border: '2px solid rgba(255, 255, 255, 0.2)',
                    boxShadow: '0 8px 32px rgba(168, 85, 247, 0.2)',
                    zIndex: 5,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '1rem',
                    cursor: 'default',
                }}
            >
                <div style={{ fontSize: '2rem', marginBottom: '0.25rem' }}>⏰</div>
                <div style={{
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    color: 'white',
                    textAlign: 'center',
                    lineHeight: 1.2,
                    textShadow: '0 2px 4px rgba(0,0,0,0.2)'
                }}>
                    Open<br />Daily
                </div>
            </motion.div>

            {/* Local Favorite - Shows on Mobile Center */}
            <motion.div
                className="floating-badge-mobile-center"
                animate={{
                    y: [0, 18, 0],
                    x: [0, 12, 0],
                }}
                transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
                style={{
                    position: 'absolute',
                    bottom: '28%',
                    left: '12%',
                    width: '100px',
                    height: '100px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, rgba(236, 72, 153, 0.25) 0%, rgba(244, 114, 182, 0.15) 100%)',
                    backdropFilter: 'blur(20px)',
                    border: '2px solid rgba(255, 255, 255, 0.2)',
                    boxShadow: '0 8px 32px rgba(236, 72, 153, 0.2)',
                    zIndex: 5,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '0.75rem',
                    cursor: 'default',
                }}
            >
                <div style={{ fontSize: '1.8rem', marginBottom: '0.2rem' }}>❤️</div>
                <div style={{
                    fontSize: '0.65rem',
                    fontWeight: 700,
                    color: 'white',
                    textAlign: 'center',
                    lineHeight: 1.2,
                    textShadow: '0 2px 4px rgba(0,0,0,0.2)'
                }}>
                    Local<br />Favorite
                </div>
            </motion.div>

            {/* Family Owned - Desktop Only */}
            <motion.div
                className="floating-badge-desktop"
                animate={{
                    scale: [1, 1.06, 1],
                    rotate: [0, 6, 0],
                }}
                transition={{
                    duration: 8.5,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
                style={{
                    position: 'absolute',
                    top: '48%',
                    left: '3%',
                    width: '85px',
                    height: '85px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, rgba(14, 165, 233, 0.25) 0%, rgba(56, 189, 248, 0.15) 100%)',
                    backdropFilter: 'blur(20px)',
                    border: '2px solid rgba(255, 255, 255, 0.2)',
                    boxShadow: '0 8px 32px rgba(14, 165, 233, 0.2)',
                    zIndex: 5,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '0.65rem',
                    cursor: 'default',
                }}
            >
                <div style={{ fontSize: '1.6rem', marginBottom: '0.2rem' }}>🏠</div>
                <div style={{
                    fontSize: '0.6rem',
                    fontWeight: 700,
                    color: 'white',
                    textAlign: 'center',
                    lineHeight: 1.2,
                    textShadow: '0 2px 4px rgba(0,0,0,0.2)'
                }}>
                    Family<br />Owned
                </div>
            </motion.div>

            {/* Content */}
            <div className="container" style={{
                position: 'relative',
                zIndex: 10,
                paddingTop: 'clamp(100px, 15vh, 140px)',
            }}>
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
                        className="hero-trust-badges"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1, duration: 0.8 }}
                        style={{
                            marginTop: '3rem',
                            display: 'inline-flex',
                            flexWrap: 'wrap',
                            alignItems: 'center',
                            gap: '1.5rem',
                            background: 'rgba(15, 23, 42, 0.3)',
                            backdropFilter: 'blur(12px)',
                            padding: '0.75rem 1.5rem',
                            borderRadius: '1rem',
                            border: '1px solid rgba(255, 255, 255, 0.1)',
                            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                        }}
                    >
                        <div className="trust-badge-item" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <div style={{
                                display: 'flex',
                                gap: '2px',
                                background: 'rgba(255, 255, 255, 0.1)',
                                padding: '4px 6px',
                                borderRadius: '6px',
                            }}>
                                {[1, 2, 3, 4, 5].map(i => (
                                    <Star key={i} size={12} fill="#fbbf24" color="#fbbf24" style={{ filter: 'drop-shadow(0 1px 2px rgba(251, 191, 36, 0.3))' }} />
                                ))}
                            </div>
                            <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'white' }}>5-Star Rated</span>
                        </div>

                        <div style={{
                            width: '1px',
                            height: '20px',
                            background: 'rgba(255, 255, 255, 0.2)',
                            display: 'none',
                        }}></div>

                        <div className="trust-badge-item" style={{
                            fontSize: '0.85rem',
                            fontWeight: 600,
                            color: 'white',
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
                                animation: 'pulse 2s infinite',
                            }}></span>
                            Open Now
                        </div>

                        <div className="trust-badge-item" style={{ fontSize: '0.85rem', fontWeight: 600, color: 'white', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Users size={16} className="text-gray-300" />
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
