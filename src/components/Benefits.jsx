import { motion } from 'framer-motion';
import { MapPin, Clock, Leaf, ShieldCheck, Truck, Heart, Sparkles } from 'lucide-react';

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
        }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: {
            duration: 0.6,
            ease: [0.22, 1, 0.36, 1]
        }
    }
};

export default function Benefits() {
    return (
        <section id="benefits" style={{
            padding: '6rem 0',
            background: 'linear-gradient(180deg, var(--bg-subtle) 0%, white 100%)',
            position: 'relative',
            overflow: 'hidden',
        }}>
            {/* Background Decorations */}
            <div style={{
                position: 'absolute',
                top: '20%',
                left: '-10%',
                width: '400px',
                height: '400px',
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(22, 163, 74, 0.06) 0%, transparent 70%)',
                zIndex: 0,
            }}></div>
            <div style={{
                position: 'absolute',
                bottom: '10%',
                right: '-10%',
                width: '500px',
                height: '500px',
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(168, 85, 247, 0.05) 0%, transparent 70%)',
                zIndex: 0,
            }}></div>

            <div className="container" style={{ position: 'relative', zIndex: 1 }}>
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    style={{ textAlign: 'center', marginBottom: '4rem' }}
                >
                    <motion.span
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            padding: '0.5rem 1rem',
                            background: 'linear-gradient(135deg, rgba(168, 85, 247, 0.1) 0%, rgba(168, 85, 247, 0.05) 100%)',
                            borderRadius: '9999px',
                            color: '#a855f7',
                            fontWeight: 600,
                            fontSize: '0.85rem',
                            letterSpacing: '0.05em',
                            textTransform: 'uppercase',
                            marginBottom: '1rem',
                            border: '1px solid rgba(168, 85, 247, 0.15)',
                        }}
                    >
                        <Sparkles size={14} />
                        Why Choose Us
                    </motion.span>
                    <h2 style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: 'clamp(2rem, 5vw, 3.5rem)',
                        fontWeight: 700,
                        color: 'var(--text-main)',
                        lineHeight: 1.1,
                        marginBottom: '1rem',
                    }}>
                        Experience the
                        <br />
                        <span style={{
                            background: 'linear-gradient(135deg, #16a34a 0%, #22c55e 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text',
                        }}>Neighborhood Difference</span>
                    </h2>
                </motion.div>

                {/* Bento Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="bento-grid"
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(4, 1fr)',
                        gridTemplateRows: 'repeat(2, auto)',
                        gap: '1.25rem',
                    }}
                >
                    {/* Main Feature: Location - Large Block (2x2) */}
                    <motion.div
                        variants={itemVariants}
                        whileHover={{ scale: 1.02, y: -5 }}
                        className="bento-large"
                        style={{
                            gridColumn: 'span 2',
                            gridRow: 'span 2',
                            background: 'linear-gradient(135deg, #16a34a 0%, #15803d 50%, #14532d 100%)',
                            borderRadius: '1.5rem',
                            padding: 'clamp(1.5rem, 4vw, 2.5rem)',
                            color: 'white',
                            position: 'relative',
                            overflow: 'hidden',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'space-between',
                            minHeight: '380px',
                            boxShadow: '0 20px 50px rgba(22, 163, 74, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
                            border: '1px solid rgba(255, 255, 255, 0.1)',
                            cursor: 'pointer',
                            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.boxShadow = '0 30px 60px rgba(22, 163, 74, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.15)';
                            e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.2)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.boxShadow = '0 20px 50px rgba(22, 163, 74, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1)';
                            e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                        }}
                    >
                        {/* Noise Texture Overlay */}
                        <div style={{
                            position: 'absolute',
                            inset: 0,
                            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
                            opacity: 0.03,
                            mixBlendMode: 'overlay',
                            pointerEvents: 'none',
                        }}></div>

                        {/* Background Icon */}
                        <div style={{
                            position: 'absolute',
                            right: '-30px',
                            bottom: '-30px',
                            opacity: 0.08,
                        }}>
                            <MapPin size={280} strokeWidth={1} />
                        </div>

                        <div style={{ position: 'relative', zIndex: 1 }}>
                            <div style={{
                                width: '60px',
                                height: '60px',
                                borderRadius: '1rem',
                                background: 'rgba(255, 255, 255, 0.15)',
                                backdropFilter: 'blur(10px)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                marginBottom: '1.5rem',
                                border: '1px solid rgba(255, 255, 255, 0.2)',
                                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
                            }}>
                                <MapPin size={28} />
                            </div>
                            <h3 style={{
                                fontFamily: 'var(--font-display)',
                                fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
                                fontWeight: 700,
                                lineHeight: 1.1,
                                marginBottom: '1rem',
                                letterSpacing: '-0.02em',
                            }}>
                                Right Where
                                <br />You Are
                            </h3>
                            <p style={{
                                fontSize: '1.1rem',
                                lineHeight: 1.7,
                                opacity: 0.9,
                                maxWidth: '320px',
                            }}>
                                Forget the 5km drive to big markets. We're within 1-3km radius in Carsadang Bago II.
                                <strong style={{ opacity: 1, fontWeight: 600 }}> Save gas, save time, shop local.</strong>
                            </p>
                        </div>

                        {/* Distance Badge */}
                        <div style={{
                            position: 'relative',
                            zIndex: 1,
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            padding: '0.75rem 1.25rem',
                            background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.2) 0%, rgba(255, 255, 255, 0.1) 100%)',
                            backdropFilter: 'blur(10px)',
                            borderRadius: '9999px',
                            width: 'fit-content',
                            border: '1px solid rgba(255, 255, 255, 0.2)',
                            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
                        }}>
                            <span style={{ fontSize: '1.5rem', fontWeight: 700, letterSpacing: '-0.02em' }}>1-3km</span>
                            <span style={{ opacity: 0.9, fontSize: '0.9rem' }}>away from you</span>
                        </div>
                    </motion.div>

                    {/* Hours Card */}
                    <motion.div
                        variants={itemVariants}
                        whileHover={{ scale: 1.03, y: -5 }}
                        style={{
                            gridColumn: 'span 1',
                            background: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
                            borderRadius: '1.5rem',
                            padding: '1.75rem',
                            color: 'white',
                            position: 'relative',
                            overflow: 'hidden',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'space-between',
                            minHeight: '180px',
                            boxShadow: '0 15px 40px rgba(249, 115, 22, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
                            border: '1px solid rgba(255, 255, 255, 0.1)',
                            cursor: 'pointer',
                            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.boxShadow = '0 20px 50px rgba(249, 115, 22, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.15)';
                            e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.2)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.boxShadow = '0 15px 40px rgba(249, 115, 22, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1)';
                            e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                        }}
                    >
                        <div style={{
                            position: 'absolute',
                            inset: 0,
                            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
                            opacity: 0.03,
                            mixBlendMode: 'overlay',
                            pointerEvents: 'none',
                        }}></div>
                        <div style={{
                            position: 'absolute',
                            right: '-20px',
                            bottom: '-20px',
                            opacity: 0.15,
                        }}>
                            <Clock size={140} strokeWidth={1} />
                        </div>
                        <div style={{ position: 'relative', zIndex: 1 }}>
                            <div style={{
                                width: '48px',
                                height: '48px',
                                borderRadius: '0.75rem',
                                background: 'rgba(255, 255, 255, 0.2)',
                                backdropFilter: 'blur(10px)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                marginBottom: '1rem',
                            }}>
                                <Clock size={22} />
                            </div>
                            <h3 style={{
                                fontFamily: 'var(--font-display)',
                                fontSize: '1.5rem',
                                fontWeight: 700,
                                marginBottom: '0.5rem',
                            }}>
                                4 AM - 10 PM
                            </h3>
                            <p style={{ opacity: 0.9, fontSize: '0.95rem', lineHeight: 1.5 }}>
                                Open early for morning prep, late for last-minute needs.
                            </p>
                        </div>
                    </motion.div>

                    {/* Fresh Card */}
                    <motion.div
                        variants={itemVariants}
                        whileHover={{ scale: 1.03, y: -5 }}
                        style={{
                            gridColumn: 'span 1',
                            background: 'linear-gradient(135deg, #14b8a6 0%, #0d9488 100%)',
                            borderRadius: '1.5rem',
                            padding: '1.75rem',
                            color: 'white',
                            position: 'relative',
                            overflow: 'hidden',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'space-between',
                            minHeight: '180px',
                            boxShadow: '0 15px 40px rgba(20, 184, 166, 0.25)',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease',
                        }}
                    >
                        <div style={{
                            position: 'absolute',
                            right: '-20px',
                            bottom: '-20px',
                            opacity: 0.15,
                        }}>
                            <Leaf size={140} strokeWidth={1} />
                        </div>
                        <div style={{ position: 'relative', zIndex: 1 }}>
                            <div style={{
                                width: '48px',
                                height: '48px',
                                borderRadius: '0.75rem',
                                background: 'rgba(255, 255, 255, 0.2)',
                                backdropFilter: 'blur(10px)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                marginBottom: '1rem',
                            }}>
                                <Leaf size={22} />
                            </div>
                            <h3 style={{
                                fontFamily: 'var(--font-display)',
                                fontSize: '1.5rem',
                                fontWeight: 700,
                                marginBottom: '0.5rem',
                            }}>
                                Farm Fresh
                            </h3>
                            <p style={{ opacity: 0.9, fontSize: '0.95rem', lineHeight: 1.5 }}>
                                Stocks arrive daily. 100% freshness guaranteed.
                            </p>
                        </div>
                    </motion.div>

                    {/* Quality Card */}
                    <motion.div
                        variants={itemVariants}
                        whileHover={{ scale: 1.03, y: -5 }}
                        style={{
                            gridColumn: 'span 1',
                            background: 'linear-gradient(135deg, #a855f7 0%, #9333ea 100%)',
                            borderRadius: '1.5rem',
                            padding: '1.75rem',
                            color: 'white',
                            position: 'relative',
                            overflow: 'hidden',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'space-between',
                            minHeight: '180px',
                            boxShadow: '0 15px 40px rgba(168, 85, 247, 0.25)',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease',
                        }}
                    >
                        <div style={{
                            position: 'absolute',
                            right: '-20px',
                            bottom: '-20px',
                            opacity: 0.15,
                        }}>
                            <ShieldCheck size={140} strokeWidth={1} />
                        </div>
                        <div style={{ position: 'relative', zIndex: 1 }}>
                            <div style={{
                                width: '48px',
                                height: '48px',
                                borderRadius: '0.75rem',
                                background: 'rgba(255, 255, 255, 0.2)',
                                backdropFilter: 'blur(10px)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                marginBottom: '1rem',
                            }}>
                                <ShieldCheck size={22} />
                            </div>
                            <h3 style={{
                                fontFamily: 'var(--font-display)',
                                fontSize: '1.5rem',
                                fontWeight: 700,
                                marginBottom: '0.5rem',
                            }}>
                                Quality Checked
                            </h3>
                            <p style={{ opacity: 0.9, fontSize: '0.95rem', lineHeight: 1.5 }}>
                                Hand-picked items for your family's best.
                            </p>
                        </div>
                    </motion.div>

                    {/* Community Card - NEW to fill empty space */}
                    <motion.div
                        variants={itemVariants}
                        whileHover={{ scale: 1.03, y: -5 }}
                        style={{
                            gridColumn: 'span 1',
                            background: 'linear-gradient(135deg, #ec4899 0%, #db2777 100%)',
                            borderRadius: '1.5rem',
                            padding: '1.75rem',
                            color: 'white',
                            position: 'relative',
                            overflow: 'hidden',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'space-between',
                            minHeight: '180px',
                            boxShadow: '0 15px 40px rgba(236, 72, 153, 0.25)',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease',
                        }}
                    >
                        <div style={{
                            position: 'absolute',
                            right: '-20px',
                            bottom: '-20px',
                            opacity: 0.15,
                        }}>
                            <Heart size={140} strokeWidth={1} />
                        </div>
                        <div style={{ position: 'relative', zIndex: 1 }}>
                            <div style={{
                                width: '48px',
                                height: '48px',
                                borderRadius: '0.75rem',
                                background: 'rgba(255, 255, 255, 0.2)',
                                backdropFilter: 'blur(10px)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                marginBottom: '1rem',
                            }}>
                                <Heart size={22} />
                            </div>
                            <h3 style={{
                                fontFamily: 'var(--font-display)',
                                fontSize: '1.5rem',
                                fontWeight: 700,
                                marginBottom: '0.5rem',
                            }}>
                                Community First
                            </h3>
                            <p style={{ opacity: 0.9, fontSize: '0.95rem', lineHeight: 1.5 }}>
                                Serving neighbors with care since day one.
                            </p>
                        </div>
                    </motion.div>

                    {/* No Commute Card - Wide (spans 2 columns now) */}
                    <motion.div
                        variants={itemVariants}
                        whileHover={{ scale: 1.02, y: -5 }}
                        className="bento-wide"
                        style={{
                            gridColumn: 'span 2',
                            background: 'linear-gradient(135deg, #f43f5e 0%, #e11d48 100%)',
                            borderRadius: '1.5rem',
                            padding: '2rem',
                            color: 'white',
                            position: 'relative',
                            overflow: 'hidden',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: '2rem',
                            minHeight: '140px',
                            boxShadow: '0 15px 40px rgba(244, 63, 94, 0.25)',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease',
                        }}
                    >
                        <div style={{
                            position: 'absolute',
                            right: '5%',
                            bottom: '-30px',
                            opacity: 0.1,
                        }}>
                            <Truck size={200} strokeWidth={1} />
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', position: 'relative', zIndex: 1 }}>
                            <div style={{
                                width: '56px',
                                height: '56px',
                                borderRadius: '1rem',
                                background: 'rgba(255, 255, 255, 0.2)',
                                backdropFilter: 'blur(10px)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                flexShrink: 0,
                            }}>
                                <Truck size={26} />
                            </div>
                            <div>
                                <h3 style={{
                                    fontFamily: 'var(--font-display)',
                                    fontSize: '1.75rem',
                                    fontWeight: 700,
                                    marginBottom: '0.25rem',
                                }}>
                                    No Long Commutes
                                </h3>
                                <p style={{ opacity: 0.9, fontSize: '1rem' }}>
                                    Accessible by tricycle or walking. Skip the traffic and long lines at the mall.
                                </p>
                            </div>
                        </div>
                        <div style={{
                            position: 'relative',
                            zIndex: 1,
                            background: 'rgba(255, 255, 255, 0.15)',
                            backdropFilter: 'blur(10px)',
                            padding: '1rem 1.5rem',
                            borderRadius: '1rem',
                            textAlign: 'center',
                            border: '1px solid rgba(255, 255, 255, 0.1)',
                        }}>
                            <span style={{ fontSize: '2rem', fontWeight: 700, display: 'block' }}>15</span>
                            <span style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em', opacity: 0.8 }}>Mins Saved</span>
                        </div>
                    </motion.div>
                </motion.div>
            </div>

            {/* Responsive Grid Styles */}
            <style>{`
                @media (max-width: 1024px) {
                    .bento-grid {
                        grid-template-columns: repeat(2, 1fr) !important;
                    }
                    .bento-large {
                        grid-column: span 2 !important;
                    }
                    .bento-wide {
                        grid-column: span 2 !important;
                    }
                }
                @media (max-width: 640px) {
                    .bento-grid {
                        grid-template-columns: 1fr !important;
                    }
                    .bento-grid > div {
                        grid-column: span 1 !important;
                        grid-row: span 1 !important;
                    }
                    .bento-wide {
                        flex-direction: column !important;
                        text-align: center !important;
                    }
                    .bento-wide > div:first-child {
                        flex-direction: column !important;
                    }
                }
            `}</style>
        </section>
    );
}
