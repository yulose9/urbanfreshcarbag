import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, MessageSquare, User, Mail, Phone, CheckCircle, Store, Sparkles } from 'lucide-react';

export default function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        inquiryType: 'customer',
        message: '',
    });
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Form submitted:', formData);
        setIsSubmitted(true);
        setTimeout(() => {
            setIsSubmitted(false);
            setFormData({ name: '', email: '', phone: '', inquiryType: 'customer', message: '' });
        }, 3000);
    };

    return (
        <section id="contact" style={{
            padding: 'clamp(3rem, 8vw, 6rem) 0',
            background: 'linear-gradient(180deg, var(--bg-subtle) 0%, white 100%)',
            position: 'relative',
            overflow: 'hidden',
        }}>
            {/* Background Decorations */}
            <div style={{
                position: 'absolute',
                top: '10%',
                right: '-5%',
                width: '400px',
                height: '400px',
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(22, 163, 74, 0.06) 0%, transparent 70%)',
                zIndex: 0,
            }}></div>
            <div style={{
                position: 'absolute',
                bottom: '10%',
                left: '-5%',
                width: '300px',
                height: '300px',
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(249, 115, 22, 0.06) 0%, transparent 70%)',
                zIndex: 0,
            }}></div>

            <div className="container" style={{ position: 'relative', zIndex: 1, padding: '0 1rem' }}>
                <div className="contact-grid" style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 350px), 1fr))',
                    gap: 'clamp(2rem, 5vw, 4rem)',
                    alignItems: 'start',
                }}>
                    {/* Left Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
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
                            <MessageSquare size={14} />
                            Get In Touch
                        </motion.span>

                        <h2 style={{
                            fontFamily: 'var(--font-display)',
                            fontSize: 'clamp(1.75rem, 5vw, 3rem)',
                            fontWeight: 700,
                            color: 'var(--text-main)',
                            lineHeight: 1.1,
                            marginBottom: '1.5rem',
                        }}>
                            Have Questions or
                            <br />
                            <span style={{
                                background: 'linear-gradient(135deg, #16a34a 0%, #22c55e 100%)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                backgroundClip: 'text',
                            }}>Want to Join Us?</span>
                        </h2>

                        <p style={{
                            color: 'var(--text-muted)',
                            fontSize: 'clamp(0.95rem, 2vw, 1.125rem)',
                            lineHeight: 1.7,
                            marginBottom: '2rem',
                        }}>
                            Whether you're a customer with questions, or a vendor looking to
                            <strong style={{ color: 'var(--text-main)' }}> rent a stall </strong>
                            at our newly opened market — we'd love to hear from you!
                        </p>

                        {/* NEW: Vendor Promo Card */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            style={{
                                background: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
                                borderRadius: '1rem',
                                padding: 'clamp(1rem, 3vw, 1.5rem)',
                                marginBottom: '2rem',
                                color: 'white',
                                position: 'relative',
                                overflow: 'hidden',
                            }}
                        >
                            <div style={{
                                position: 'absolute',
                                right: '-20px',
                                bottom: '-20px',
                                opacity: 0.15,
                            }}>
                                <Store size={100} strokeWidth={1} />
                            </div>
                            <div style={{ position: 'relative', zIndex: 1 }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                                    <Sparkles size={18} />
                                    <span style={{ fontWeight: 700, fontSize: 'clamp(0.9rem, 2vw, 1rem)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                        Now Accepting Vendors!
                                    </span>
                                </div>
                                <p style={{ fontSize: 'clamp(0.85rem, 2vw, 0.95rem)', opacity: 0.95, lineHeight: 1.6 }}>
                                    Be part of our growing community! We have stall spaces available for rent.
                                    Sell your goods in a prime location with high foot traffic.
                                </p>
                            </div>
                        </motion.div>

                        {/* Quick Contact Info */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                <div style={{
                                    width: '40px',
                                    height: '40px',
                                    borderRadius: '0.75rem',
                                    background: 'rgba(22, 163, 74, 0.1)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    flexShrink: 0,
                                }}>
                                    <Phone size={18} color="var(--primary)" />
                                </div>
                                <div>
                                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.1rem' }}>Call us at</p>
                                    <p style={{ fontWeight: 600, color: 'var(--text-main)', fontSize: 'clamp(0.9rem, 2vw, 1rem)' }}>0917 876 3349</p>
                                </div>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                <div style={{
                                    width: '40px',
                                    height: '40px',
                                    borderRadius: '0.75rem',
                                    background: 'rgba(249, 115, 22, 0.1)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    flexShrink: 0,
                                }}>
                                    <Mail size={18} color="var(--accent)" />
                                </div>
                                <div>
                                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.1rem' }}>Visit us at</p>
                                    <p style={{ fontWeight: 600, color: 'var(--text-main)', fontSize: 'clamp(0.9rem, 2vw, 1rem)' }}>Carsadang Bago II, Imus</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <form
                            onSubmit={handleSubmit}
                            style={{
                                background: 'white',
                                padding: 'clamp(1.5rem, 4vw, 2.5rem)',
                                borderRadius: '1.5rem',
                                boxShadow: '0 25px 60px rgba(0, 0, 0, 0.08)',
                                border: '1px solid rgba(0, 0, 0, 0.04)',
                            }}
                        >
                            {isSubmitted ? (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    style={{
                                        display: 'flex',
                                        flexDirection: 'column',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        padding: 'clamp(2rem, 5vw, 3rem)',
                                        textAlign: 'center',
                                    }}
                                >
                                    <div style={{
                                        width: '80px',
                                        height: '80px',
                                        borderRadius: '50%',
                                        background: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        marginBottom: '1.5rem',
                                        boxShadow: '0 10px 30px rgba(22, 163, 74, 0.3)',
                                    }}>
                                        <CheckCircle size={40} color="white" />
                                    </div>
                                    <h3 style={{
                                        fontFamily: 'var(--font-display)',
                                        fontSize: '1.5rem',
                                        fontWeight: 700,
                                        color: 'var(--text-main)',
                                        marginBottom: '0.5rem',
                                    }}>
                                        Message Sent!
                                    </h3>
                                    <p style={{ color: 'var(--text-muted)' }}>
                                        Thank you! We'll get back to you soon.
                                    </p>
                                </motion.div>
                            ) : (
                                <>
                                    <h3 style={{
                                        fontFamily: 'var(--font-display)',
                                        fontSize: 'clamp(1.25rem, 3vw, 1.5rem)',
                                        fontWeight: 700,
                                        color: 'var(--text-main)',
                                        marginBottom: '1.5rem',
                                    }}>
                                        Send Us a Message
                                    </h3>

                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                        {/* Inquiry Type Selector */}
                                        <div style={{
                                            display: 'grid',
                                            gridTemplateColumns: '1fr 1fr',
                                            gap: '0.75rem',
                                            marginBottom: '0.5rem',
                                            position: 'relative',
                                        }}>
                                            <motion.button
                                                type="button"
                                                onClick={() => setFormData({ ...formData, inquiryType: 'customer' })}
                                                whileHover={{ scale: 1.02 }}
                                                whileTap={{ scale: 0.98 }}
                                                animate={{
                                                    borderColor: formData.inquiryType === 'customer' ? '#16a34a' : '#e5e7eb',
                                                    backgroundColor: formData.inquiryType === 'customer' ? 'rgba(22, 163, 74, 0.1)' : '#f9fafb',
                                                    color: formData.inquiryType === 'customer' ? '#16a34a' : '#6b7280',
                                                }}
                                                transition={{ duration: 0.3, ease: 'easeOut' }}
                                                style={{
                                                    padding: '0.75rem 1rem',
                                                    border: '2px solid',
                                                    borderRadius: '0.75rem',
                                                    fontWeight: 600,
                                                    fontSize: 'clamp(0.8rem, 2vw, 0.9rem)',
                                                    cursor: 'pointer',
                                                }}
                                            >
                                                🛒 Customer
                                            </motion.button>
                                            <motion.button
                                                type="button"
                                                onClick={() => setFormData({ ...formData, inquiryType: 'vendor' })}
                                                whileHover={{ scale: 1.02 }}
                                                whileTap={{ scale: 0.98 }}
                                                animate={{
                                                    borderColor: formData.inquiryType === 'vendor' ? '#f97316' : '#e5e7eb',
                                                    backgroundColor: formData.inquiryType === 'vendor' ? 'rgba(249, 115, 22, 0.1)' : '#f9fafb',
                                                    color: formData.inquiryType === 'vendor' ? '#f97316' : '#6b7280',
                                                }}
                                                transition={{ duration: 0.3, ease: 'easeOut' }}
                                                style={{
                                                    padding: '0.75rem 1rem',
                                                    border: '2px solid',
                                                    borderRadius: '0.75rem',
                                                    fontWeight: 600,
                                                    fontSize: 'clamp(0.8rem, 2vw, 0.9rem)',
                                                    cursor: 'pointer',
                                                }}
                                            >
                                                🏪 Rent a Stall
                                            </motion.button>
                                        </div>

                                        {/* Name Input */}
                                        <div style={{ position: 'relative' }}>
                                            <User
                                                size={18}
                                                color="var(--text-muted)"
                                                style={{
                                                    position: 'absolute',
                                                    left: '1rem',
                                                    top: '50%',
                                                    transform: 'translateY(-50%)',
                                                }}
                                            />
                                            <input
                                                type="text"
                                                name="name"
                                                placeholder="Your Name"
                                                value={formData.name}
                                                onChange={handleChange}
                                                required
                                                style={{
                                                    width: '100%',
                                                    padding: '1rem 1rem 1rem 3rem',
                                                    border: '2px solid var(--bg-muted)',
                                                    borderRadius: '0.75rem',
                                                    fontSize: 'clamp(0.9rem, 2vw, 1rem)',
                                                    transition: 'all 0.3s ease',
                                                    outline: 'none',
                                                    background: 'var(--bg-subtle)',
                                                    boxSizing: 'border-box',
                                                }}
                                                onFocus={(e) => {
                                                    e.target.style.borderColor = 'var(--primary)';
                                                    e.target.style.background = 'white';
                                                }}
                                                onBlur={(e) => {
                                                    e.target.style.borderColor = 'var(--bg-muted)';
                                                    e.target.style.background = 'var(--bg-subtle)';
                                                }}
                                            />
                                        </div>

                                        {/* Phone Input */}
                                        <div style={{ position: 'relative' }}>
                                            <Phone
                                                size={18}
                                                color="var(--text-muted)"
                                                style={{
                                                    position: 'absolute',
                                                    left: '1rem',
                                                    top: '50%',
                                                    transform: 'translateY(-50%)',
                                                }}
                                            />
                                            <input
                                                type="tel"
                                                name="phone"
                                                placeholder="Phone Number"
                                                value={formData.phone}
                                                onChange={handleChange}
                                                required
                                                style={{
                                                    width: '100%',
                                                    padding: '1rem 1rem 1rem 3rem',
                                                    border: '2px solid var(--bg-muted)',
                                                    borderRadius: '0.75rem',
                                                    fontSize: 'clamp(0.9rem, 2vw, 1rem)',
                                                    transition: 'all 0.3s ease',
                                                    outline: 'none',
                                                    background: 'var(--bg-subtle)',
                                                    boxSizing: 'border-box',
                                                }}
                                                onFocus={(e) => {
                                                    e.target.style.borderColor = 'var(--primary)';
                                                    e.target.style.background = 'white';
                                                }}
                                                onBlur={(e) => {
                                                    e.target.style.borderColor = 'var(--bg-muted)';
                                                    e.target.style.background = 'var(--bg-subtle)';
                                                }}
                                            />
                                        </div>

                                        {/* Message Textarea */}
                                        <div style={{ position: 'relative' }}>
                                            <MessageSquare
                                                size={18}
                                                color="var(--text-muted)"
                                                style={{
                                                    position: 'absolute',
                                                    left: '1rem',
                                                    top: '1rem',
                                                    zIndex: 2,
                                                }}
                                            />
                                            {/* Animated Placeholder Overlay */}
                                            {!formData.message && (
                                                <motion.span
                                                    key={formData.inquiryType}
                                                    initial={{ opacity: 0, x: -10 }}
                                                    animate={{ opacity: 1, x: 0 }}
                                                    exit={{ opacity: 0, x: 10 }}
                                                    transition={{ duration: 0.25 }}
                                                    style={{
                                                        position: 'absolute',
                                                        left: '3rem',
                                                        top: '1rem',
                                                        color: '#9ca3af',
                                                        fontSize: 'clamp(0.9rem, 2vw, 1rem)',
                                                        pointerEvents: 'none',
                                                        zIndex: 1,
                                                    }}
                                                >
                                                    {formData.inquiryType === 'vendor'
                                                        ? "Tell us about your business and what you'd like to sell..."
                                                        : "Your message or inquiry..."}
                                                </motion.span>
                                            )}
                                            <textarea
                                                name="message"
                                                value={formData.message}
                                                onChange={handleChange}
                                                required
                                                rows={4}
                                                style={{
                                                    width: '100%',
                                                    padding: '1rem 1rem 1rem 3rem',
                                                    border: '2px solid var(--bg-muted)',
                                                    borderRadius: '0.75rem',
                                                    fontSize: 'clamp(0.9rem, 2vw, 1rem)',
                                                    transition: 'all 0.3s ease',
                                                    outline: 'none',
                                                    resize: 'vertical',
                                                    minHeight: '100px',
                                                    fontFamily: 'inherit',
                                                    background: 'var(--bg-subtle)',
                                                    boxSizing: 'border-box',
                                                    position: 'relative',
                                                    zIndex: 0,
                                                }}
                                                onFocus={(e) => {
                                                    e.target.style.borderColor = 'var(--primary)';
                                                    e.target.style.background = 'white';
                                                }}
                                                onBlur={(e) => {
                                                    e.target.style.borderColor = 'var(--bg-muted)';
                                                    e.target.style.background = 'var(--bg-subtle)';
                                                }}
                                            />
                                        </div>

                                        {/* Submit Button */}
                                        <motion.button
                                            type="submit"
                                            whileHover={{ scale: 1.02, y: -2 }}
                                            whileTap={{ scale: 0.98 }}
                                            animate={{
                                                background: formData.inquiryType === 'vendor'
                                                    ? 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)'
                                                    : 'linear-gradient(135deg, #16a34a 0%, #15803d 100%)',
                                                boxShadow: formData.inquiryType === 'vendor'
                                                    ? '0 10px 30px rgba(249, 115, 22, 0.3)'
                                                    : '0 10px 30px rgba(22, 163, 74, 0.3)',
                                            }}
                                            transition={{ duration: 0.3, ease: 'easeOut' }}
                                            style={{
                                                width: '100%',
                                                padding: 'clamp(0.875rem, 2vw, 1rem) 2rem',
                                                color: 'white',
                                                border: 'none',
                                                borderRadius: '0.75rem',
                                                fontSize: 'clamp(0.9rem, 2vw, 1rem)',
                                                fontWeight: 600,
                                                cursor: 'pointer',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                gap: '0.5rem',
                                            }}
                                        >
                                            <Send size={18} />
                                            <motion.span
                                                key={formData.inquiryType}
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ duration: 0.2 }}
                                            >
                                                {formData.inquiryType === 'vendor' ? 'Inquire About Stalls' : 'Send Message'}
                                            </motion.span>
                                        </motion.button>
                                    </div>
                                </>
                            )}
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
