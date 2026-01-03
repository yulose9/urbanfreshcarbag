import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Sparkles, Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react';

const categories = [
    {
        id: 1,
        title: 'Fresh Produce',
        desc: 'Hand-picked fruits and vegetables sourced from local farmers. Quality you can see and taste.',
        image: '/products/tomato.png',
        gradient: 'linear-gradient(135deg, #dcfce7 0%, #bbf7d0 100%)',
        iconBg: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)',
        accent: '#16a34a',
    },
    {
        id: 2,
        title: 'Daily Essentials',
        desc: 'Everything you need for your pantry, stocked fresh daily. Rice, oil, condiments, and more.',
        image: '/products/cucumber.png',
        gradient: 'linear-gradient(135deg, #ffedd5 0%, #fed7aa 100%)',
        iconBg: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
        accent: '#ea580c',
    },
    {
        id: 3,
        title: 'Meat & Poultry',
        desc: 'Clean, fresh cuts prepared by our expert team. Quality meat for every meal.',
        image: '/products/capsicum.png',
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
                                height: '200px',
                                background: cat.gradient,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                position: 'relative',
                                overflow: 'hidden',
                            }}>
                                {/* Decorative Circle */}
                                <div style={{
                                    position: 'absolute',
                                    width: '200px',
                                    height: '200px',
                                    borderRadius: '50%',
                                    background: 'rgba(255, 255, 255, 0.4)',
                                    filter: 'blur(40px)',
                                }}></div>
                                <motion.img
                                    src={cat.image}
                                    alt={cat.title}
                                    whileHover={{ scale: 1.15, rotate: 5 }}
                                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                                    style={{
                                        width: '65%',
                                        height: '65%',
                                        objectFit: 'contain',
                                        position: 'relative',
                                        zIndex: 1,
                                        filter: 'drop-shadow(0 10px 25px rgba(0, 0, 0, 0.15))',
                                    }}
                                />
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
                                    marginBottom: '1.5rem',
                                }}>
                                    {cat.desc}
                                </p>
                                <motion.div
                                    whileHover={{ x: 5 }}
                                    style={{
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: '0.5rem',
                                        color: cat.accent,
                                        fontWeight: 600,
                                        fontSize: '0.9rem',
                                    }}
                                >
                                    Learn More <ArrowRight size={16} />
                                </motion.div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Testimonials Section */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    style={{
                        marginTop: '4rem',
                        background: 'linear-gradient(135deg, #16a34a 0%, #15803d 50%, #14532d 100%)',
                        borderRadius: '2rem',
                        padding: 'clamp(2rem, 5vw, 4rem)',
                        position: 'relative',
                        overflow: 'hidden',
                        boxShadow: '0 25px 60px rgba(22, 163, 74, 0.3)',
                    }}
                >
                    {/* Background Pattern */}
                    <div style={{
                        position: 'absolute',
                        inset: 0,
                        opacity: 0.1,
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                    }}></div>

                    {/* Large Quote Icon */}
                    <div style={{
                        position: 'absolute',
                        top: '1.5rem',
                        left: '2rem',
                        opacity: 0.15,
                    }}>
                        <Quote size={80} color="white" />
                    </div>

                    <div style={{ position: 'relative', zIndex: 1 }}>
                        {/* Header */}
                        <div style={{
                            textAlign: 'center',
                            marginBottom: '2rem',
                        }}>
                            <span style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '0.5rem',
                                padding: '0.5rem 1rem',
                                background: 'rgba(255, 255, 255, 0.15)',
                                backdropFilter: 'blur(10px)',
                                borderRadius: '9999px',
                                color: 'white',
                                fontWeight: 600,
                                fontSize: '0.8rem',
                                letterSpacing: '0.05em',
                                textTransform: 'uppercase',
                                border: '1px solid rgba(255, 255, 255, 0.2)',
                            }}>
                                <Star size={14} fill="white" />
                                Customer Stories
                            </span>
                        </div>

                        {/* Testimonial Carousel */}
                        <div style={{
                            maxWidth: '700px',
                            margin: '0 auto',
                            textAlign: 'center',
                            minHeight: '180px',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'center',
                        }}>
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={currentTestimonial}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    transition={{ duration: 0.5 }}
                                >
                                    {/* Stars */}
                                    <div style={{
                                        display: 'flex',
                                        justifyContent: 'center',
                                        gap: '4px',
                                        marginBottom: '1.5rem',
                                    }}>
                                        {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                                            <Star key={i} size={20} fill="#fbbf24" color="#fbbf24" />
                                        ))}
                                    </div>

                                    {/* Quote */}
                                    <p style={{
                                        fontFamily: 'var(--font-display)',
                                        fontSize: 'clamp(1.25rem, 3vw, 1.75rem)',
                                        fontWeight: 500,
                                        color: 'white',
                                        lineHeight: 1.5,
                                        marginBottom: '2rem',
                                    }}>
                                        "{testimonials[currentTestimonial].quote}"
                                    </p>

                                    {/* Author */}
                                    <div style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        gap: '1rem',
                                    }}>
                                        <div style={{
                                            width: '48px',
                                            height: '48px',
                                            borderRadius: '50%',
                                            background: 'rgba(255, 255, 255, 0.2)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            fontWeight: 700,
                                            color: 'white',
                                            fontSize: '0.9rem',
                                        }}>
                                            {testimonials[currentTestimonial].avatar}
                                        </div>
                                        <div style={{ textAlign: 'left' }}>
                                            <p style={{
                                                color: 'white',
                                                fontWeight: 600,
                                                marginBottom: '0.25rem',
                                            }}>
                                                {testimonials[currentTestimonial].author}
                                            </p>
                                            <p style={{
                                                color: 'rgba(255, 255, 255, 0.7)',
                                                fontSize: '0.875rem',
                                            }}>
                                                {testimonials[currentTestimonial].role}
                                            </p>
                                        </div>
                                    </div>
                                </motion.div>
                            </AnimatePresence>
                        </div>

                        {/* Navigation */}
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '1rem',
                            marginTop: '2rem',
                        }}>
                            <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={prevTestimonial}
                                style={{
                                    width: '44px',
                                    height: '44px',
                                    borderRadius: '50%',
                                    background: 'rgba(255, 255, 255, 0.15)',
                                    border: '1px solid rgba(255, 255, 255, 0.2)',
                                    color: 'white',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    cursor: 'pointer',
                                    backdropFilter: 'blur(10px)',
                                }}
                            >
                                <ChevronLeft size={20} />
                            </motion.button>

                            {/* Dots */}
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                {testimonials.map((_, index) => (
                                    <button
                                        key={index}
                                        onClick={() => setCurrentTestimonial(index)}
                                        style={{
                                            width: index === currentTestimonial ? '24px' : '8px',
                                            height: '8px',
                                            borderRadius: '9999px',
                                            background: index === currentTestimonial
                                                ? 'white'
                                                : 'rgba(255, 255, 255, 0.3)',
                                            border: 'none',
                                            cursor: 'pointer',
                                            transition: 'all 0.3s ease',
                                        }}
                                    />
                                ))}
                            </div>

                            <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={nextTestimonial}
                                style={{
                                    width: '44px',
                                    height: '44px',
                                    borderRadius: '50%',
                                    background: 'rgba(255, 255, 255, 0.15)',
                                    border: '1px solid rgba(255, 255, 255, 0.2)',
                                    color: 'white',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    cursor: 'pointer',
                                    backdropFilter: 'blur(10px)',
                                }}
                            >
                                <ChevronRight size={20} />
                            </motion.button>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
