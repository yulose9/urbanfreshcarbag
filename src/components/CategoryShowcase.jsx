import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Sparkles, Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react';

const categories = [
    {
        id: 1,
        title: 'Fresh Produce',
        desc: 'Hand-picked fruits and vegetables sourced from local farmers. Quality you can see and taste.',
        image: '/fresh-produce.jpeg',
        gradient: 'linear-gradient(135deg, #dcfce7 0%, #bbf7d0 100%)',
        iconBg: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)',
        accent: '#16a34a',
    },
    {
        id: 2,
        title: 'Daily Essentials',
        desc: 'Everything you need for your pantry, stocked fresh daily. Rice, oil, condiments, and more.',
        image: '/daily-essentials.jpeg',
        gradient: 'linear-gradient(135deg, #ffedd5 0%, #fed7aa 100%)',
        iconBg: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
        accent: '#ea580c',
    },
    {
        id: 3,
        title: 'Meat & Poultry',
        desc: 'Clean, fresh cuts prepared by our expert team. Quality meat for every meal.',
        image: '/meat-and-poultry.jpeg',
        gradient: 'linear-gradient(135deg, #fee2e2 0%, #fecaca 100%)',
        iconBg: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
        accent: '#dc2626',
    }
];

const testimonials = [
    {
        id: 1,
        quote: "Freshness you can trust, right around the corner. I no longer need to drive far for quality groceries!",
        author: "Maria Santos",
        role: "Regular Customer",
        rating: 5,
        avatar: "MS",
    },
    {
        id: 2,
        quote: "The best supermarket in the area! Fresh vegetables and friendly staff. My family loves shopping here.",
        author: "Juan dela Cruz",
        role: "Local Resident",
        rating: 5,
        avatar: "JC",
    },
    {
        id: 3,
        quote: "Finally, a store that opens early! Perfect for us vendors who need supplies before dawn.",
        author: "Aling Nena",
        role: "Carinderia Owner",
        rating: 5,
        avatar: "AN",
    },
    {
        id: 4,
        quote: "The meat section is always clean and well-maintained. I trust them for fresh cuts every time.",
        author: "Robert Garcia",
        role: "Loyal Shopper",
        rating: 5,
        avatar: "RG",
    },
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15,
        }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1]
        }
    }
};

export default function CategoryShowcase() {
    const [currentTestimonial, setCurrentTestimonial] = useState(0);

    // Auto-rotate testimonials
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    const nextTestimonial = () => {
        setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    };

    const prevTestimonial = () => {
        setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    };

    return (
        <section id="showcase" style={{
            padding: '6rem 0',
            background: 'var(--bg-subtle)',
            position: 'relative',
            overflow: 'hidden',
        }}>
            {/* Background Decorations */}
            <div style={{
                position: 'absolute',
                top: '10%',
                left: '-5%',
                width: '300px',
                height: '300px',
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(22, 163, 74, 0.08) 0%, transparent 70%)',
                zIndex: 0,
            }}></div>
            <div style={{
                position: 'absolute',
                bottom: '5%',
                right: '-5%',
                width: '400px',
                height: '400px',
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(249, 115, 22, 0.08) 0%, transparent 70%)',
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
                            background: 'linear-gradient(135deg, rgba(22, 163, 74, 0.1) 0%, rgba(22, 163, 74, 0.05) 100%)',
                            borderRadius: '9999px',
                            color: 'var(--primary)',
                            fontWeight: 600,
                            fontSize: '0.85rem',
                            letterSpacing: '0.05em',
                            textTransform: 'uppercase',
                            marginBottom: '1rem',
                            border: '1px solid rgba(22, 163, 74, 0.15)',
                        }}
                    >
                        <Sparkles size={14} />
                        What We Offer
                    </motion.span>
                    <h2 style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: 'clamp(2rem, 5vw, 3.5rem)',
                        fontWeight: 700,
                        color: 'var(--text-main)',
                        lineHeight: 1.1,
                        marginBottom: '1.5rem',
                    }}>
                        Your Neighborhood
                        <br />
                        <span style={{
                            background: 'linear-gradient(135deg, #16a34a 0%, #22c55e 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text',
                        }}>One-Stop Shop</span>
                    </h2>
                    <p style={{
                        color: 'var(--text-muted)',
                        fontSize: '1.125rem',
                        maxWidth: '600px',
                        margin: '0 auto',
                        lineHeight: 1.7,
                    }}>
                        We take pride in maintaining a clean, well-stocked, and friendly environment.
                        Experience the difference of shopping where quality meets community.
                    </p>
                </motion.div>

                {/* Category Cards */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                        gap: '2rem',
                    }}
                >
                    {categories.map((cat) => (
                        <motion.div
                            key={cat.id}
                            variants={itemVariants}
                            whileHover={{ y: -8, scale: 1.02 }}
                            style={{
                                background: 'white',
                                borderRadius: '1.5rem',
                                overflow: 'hidden',
                                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.06)',
                                border: '1px solid rgba(0, 0, 0, 0.04)',
                                transition: 'box-shadow 0.3s ease',
                                cursor: 'pointer',
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.boxShadow = `0 20px 50px rgba(0, 0, 0, 0.12), 0 0 0 1px ${cat.accent}20`;
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.06)';
                            }}
                        >
                            {/* Image Area */}
                            <div style={{
                                height: '240px',
                                position: 'relative',
                                overflow: 'hidden',
                            }}>
                                <motion.img
                                    src={cat.image}
                                    alt={cat.title}
                                    whileHover={{ scale: 1.05 }}
                                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                                    style={{
                                        width: '100%',
                                        height: '100%',
                                        objectFit: 'cover',
                                        objectPosition: 'center',
                                    }}
                                />
                                {/* Gradient Overlay for text readability if needed */}
                                <div style={{
                                    position: 'absolute',
                                    bottom: 0,
                                    left: 0,
                                    right: 0,
                                    height: '60px',
                                    background: `linear-gradient(to top, ${cat.gradient.match(/#[0-9a-f]{6}/i)?.[0] || '#ffffff'}dd, transparent)`,
                                    pointerEvents: 'none',
                                }}></div>
                            </div>

                            {/* Content Area */}
                            <div style={{ padding: '2rem' }}>
                                <h3 style={{
                                    fontFamily: 'var(--font-display)',
                                    fontSize: '1.5rem',
                                    fontWeight: 700,
                                    color: 'var(--text-main)',
                                    marginBottom: '0.75rem',
                                }}>
                                    {cat.title}
                                </h3>
                                <p style={{
                                    color: 'var(--text-muted)',
                                    lineHeight: 1.7,
                                }}>
                                    {cat.desc}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Customer Stories Section - Redesigned */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    style={{
                        marginTop: '6rem',
                    }}
                >
                    {/* Section Header */}
                    <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                        <motion.span
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '0.5rem',
                                padding: '0.5rem 1rem',
                                background: 'linear-gradient(135deg, rgba(249, 115, 22, 0.1) 0%, rgba(249, 115, 22, 0.05) 100%)',
                                borderRadius: '9999px',
                                color: 'var(--accent)',
                                fontWeight: 600,
                                fontSize: '0.85rem',
                                letterSpacing: '0.05em',
                                textTransform: 'uppercase',
                                marginBottom: '1rem',
                                border: '1px solid rgba(249, 115, 22, 0.15)',
                            }}
                        >
                            <Star size={14} fill="var(--accent)" />
                            Customer Stories
                        </motion.span>
                        <h2 style={{
                            fontFamily: 'var(--font-display)',
                            fontSize: 'clamp(2rem, 5vw, 3rem)',
                            fontWeight: 700,
                            color: 'var(--text-main)',
                            lineHeight: 1.1,
                            marginBottom: '1rem',
                        }}>
                            Loved by Our
                            <br />
                            <span style={{
                                background: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                backgroundClip: 'text',
                            }}>Community</span>
                        </h2>
                        <p style={{
                            color: 'var(--text-muted)',
                            fontSize: '1.125rem',
                            maxWidth: '600px',
                            margin: '0 auto',
                            lineHeight: 1.7,
                        }}>
                            Don't just take our word for it. Here's what our neighbors have to say.
                        </p>
                    </div>

                    {/* Testimonial Cards Grid */}
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                            gap: '1.5rem',
                        }}
                    >
                        {testimonials.map((testimonial, index) => (
                            <motion.div
                                key={testimonial.id}
                                variants={itemVariants}
                                whileHover={{ y: -8, scale: 1.02 }}
                                style={{
                                    background: 'white',
                                    borderRadius: '1.5rem',
                                    padding: '2rem',
                                    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.06)',
                                    border: '1px solid rgba(0, 0, 0, 0.04)',
                                    position: 'relative',
                                    overflow: 'hidden',
                                    transition: 'all 0.3s ease',
                                    cursor: 'pointer',
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.boxShadow = '0 20px 50px rgba(249, 115, 22, 0.15)';
                                    e.currentTarget.style.borderColor = 'rgba(249, 115, 22, 0.2)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.06)';
                                    e.currentTarget.style.borderColor = 'rgba(0, 0, 0, 0.04)';
                                }}
                            >
                                {/* Quote Icon - Decorative */}
                                <div style={{
                                    position: 'absolute',
                                    top: '1rem',
                                    right: '1rem',
                                    opacity: 0.1,
                                }}>
                                    <Quote size={50} color="#f97316" />
                                </div>

                                {/* Stars */}
                                <div style={{
                                    display: 'flex',
                                    gap: '3px',
                                    marginBottom: '1rem',
                                }}>
                                    {[...Array(testimonial.rating)].map((_, i) => (
                                        <Star
                                            key={i}
                                            size={16}
                                            fill="#fbbf24"
                                            color="#fbbf24"
                                            style={{
                                                filter: 'drop-shadow(0 1px 2px rgba(251, 191, 36, 0.3))'
                                            }}
                                        />
                                    ))}
                                </div>

                                {/* Quote Text */}
                                <p style={{
                                    color: 'var(--text-main)',
                                    fontSize: '0.95rem',
                                    lineHeight: 1.7,
                                    marginBottom: '1.5rem',
                                    position: 'relative',
                                    zIndex: 1,
                                }}>
                                    "{testimonial.quote}"
                                </p>

                                {/* Author Info */}
                                <div style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.75rem',
                                    paddingTop: '1rem',
                                    borderTop: '1px solid rgba(0, 0, 0, 0.06)',
                                }}>
                                    {/* Avatar with Gradient */}
                                    <div style={{
                                        width: '44px',
                                        height: '44px',
                                        borderRadius: '50%',
                                        background: `linear-gradient(135deg, ${index === 0 ? '#22c55e, #16a34a' :
                                            index === 1 ? '#f97316, #ea580c' :
                                                index === 2 ? '#a855f7, #9333ea' :
                                                    '#3b82f6, #2563eb'
                                            })`,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontWeight: 700,
                                        color: 'white',
                                        fontSize: '0.85rem',
                                        flexShrink: 0,
                                        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
                                    }}>
                                        {testimonial.avatar}
                                    </div>

                                    <div style={{ flex: 1 }}>
                                        <div style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '0.4rem',
                                            marginBottom: '0.15rem',
                                        }}>
                                            <p style={{
                                                color: 'var(--text-main)',
                                                fontWeight: 600,
                                                fontSize: '0.9rem',
                                            }}>
                                                {testimonial.author}
                                            </p>
                                            {/* Verified Badge */}
                                            <div style={{
                                                width: '16px',
                                                height: '16px',
                                                borderRadius: '50%',
                                                background: '#22c55e',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                            }}>
                                                <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                                                    <path d="M8.5 2.5L3.75 7.25L1.5 5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                            </div>
                                        </div>
                                        <p style={{
                                            color: 'var(--text-muted)',
                                            fontSize: '0.8rem',
                                        }}>
                                            {testimonial.role}
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
