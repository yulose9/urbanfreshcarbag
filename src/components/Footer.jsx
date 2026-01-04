import { motion } from 'framer-motion';
import { Store, Facebook, Instagram, Phone, MapPin, Clock, Heart, ArrowRight } from 'lucide-react';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    const footerLinks = {
        services: [
            { label: 'Fresh Produce', href: '#showcase' },
            { label: 'Daily Essentials', href: '#showcase' },
            { label: 'Meat & Poultry', href: '#showcase' },
            { label: 'Rent a Stall', href: '#contact' },
        ],
        quickLinks: [
            { label: 'Home', href: '#hero' },
            { label: 'What We Offer', href: '#showcase' },
            { label: 'Why Choose Us', href: '#benefits' },
            { label: 'Location', href: '#location' },
            { label: 'Contact Us', href: '#contact' },
        ],
    };

    return (
        <footer style={{
            background: 'linear-gradient(180deg, #0f172a 0%, #1e293b 100%)',
            color: 'white',
            position: 'relative',
            overflow: 'hidden',
        }}>
            {/* Decorative Elements */}
            <div style={{
                position: 'absolute',
                top: '-100px',
                right: '-100px',
                width: '300px',
                height: '300px',
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(22, 163, 74, 0.15) 0%, transparent 70%)',
            }}></div>
            <div style={{
                position: 'absolute',
                bottom: '-50px',
                left: '-50px',
                width: '200px',
                height: '200px',
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(249, 115, 22, 0.1) 0%, transparent 70%)',
            }}></div>

            {/* Newsletter Section */}
            <div style={{
                borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
            }}>
                <div className="container" style={{ padding: '3rem 1rem' }}>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        style={{
                            display: 'flex',
                            flexWrap: 'wrap',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            gap: '2rem',
                        }}
                    >
                        <div>
                            <h3 style={{
                                fontFamily: 'var(--font-display)',
                                fontSize: '1.5rem',
                                fontWeight: 700,
                                marginBottom: '0.5rem',
                            }}>
                                Stay Updated
                            </h3>
                            <p style={{
                                color: 'rgba(255, 255, 255, 0.6)',
                                fontSize: '0.95rem',
                            }}>
                                Get notified about our latest offers and fresh arrivals
                            </p>
                        </div>
                        <div style={{
                            display: 'flex',
                            gap: '0.75rem',
                            flexWrap: 'wrap',
                        }}>
                            <input
                                type="email"
                                placeholder="Enter your email"
                                style={{
                                    padding: '0.875rem 1.25rem',
                                    background: 'rgba(255, 255, 255, 0.08)',
                                    border: '1px solid rgba(255, 255, 255, 0.15)',
                                    borderRadius: '0.75rem',
                                    color: 'white',
                                    fontSize: '0.95rem',
                                    minWidth: '280px',
                                    outline: 'none',
                                }}
                            />
                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                style={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '0.5rem',
                                    padding: '0.875rem 1.5rem',
                                    background: 'linear-gradient(135deg, #16a34a 0%, #15803d 100%)',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '0.75rem',
                                    fontWeight: 600,
                                    fontSize: '0.95rem',
                                    cursor: 'pointer',
                                    boxShadow: '0 4px 15px rgba(22, 163, 74, 0.3)',
                                }}
                            >
                                Subscribe
                                <ArrowRight size={16} />
                            </motion.button>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Main Footer Content */}
            <div className="container" style={{ padding: '4rem 1rem' }}>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: '3rem',
                }}>
                    {/* Brand Column */}
                    <div>
                        <a href="#" style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.75rem',
                            textDecoration: 'none',
                            marginBottom: '1.5rem',
                        }}>
                            <div style={{
                                background: 'linear-gradient(135deg, #16a34a 0%, #22c55e 100%)',
                                padding: '0.6rem',
                                borderRadius: '0.75rem',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                            }}>
                                <Store size={22} color="white" />
                            </div>
                            <div>
                                <span style={{
                                    fontFamily: 'var(--font-display)',
                                    fontWeight: 700,
                                    fontSize: '1.25rem',
                                    color: 'white',
                                    display: 'block',
                                }}>Urban Fresh</span>
                                <span style={{
                                    fontSize: '0.7rem',
                                    color: 'rgba(255, 255, 255, 0.5)',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.05em',
                                }}>Supermarket</span>
                            </div>
                        </a>
                        <p style={{
                            color: 'rgba(255, 255, 255, 0.6)',
                            fontSize: '0.9rem',
                            lineHeight: 1.7,
                            marginBottom: '1.5rem',
                            maxWidth: '280px',
                        }}>
                            Your daily source of fresh, affordable, and high-quality groceries in Cavite.
                            Serving the community since day one.
                        </p>
                        <div style={{ display: 'flex', gap: '0.75rem' }}>
                            {[
                                { icon: Facebook, href: '#' },
                                { icon: Instagram, href: '#' },
                            ].map((social, index) => (
                                <motion.a
                                    key={index}
                                    href={social.href}
                                    whileHover={{ scale: 1.1, y: -2 }}
                                    whileTap={{ scale: 0.95 }}
                                    style={{
                                        width: '40px',
                                        height: '40px',
                                        borderRadius: '0.75rem',
                                        background: 'rgba(255, 255, 255, 0.08)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        color: 'rgba(255, 255, 255, 0.7)',
                                        transition: 'all 0.2s ease',
                                    }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.background = 'var(--primary)';
                                        e.currentTarget.style.color = 'white';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.08)';
                                        e.currentTarget.style.color = 'rgba(255, 255, 255, 0.7)';
                                    }}
                                >
                                    <social.icon size={18} />
                                </motion.a>
                            ))}
                        </div>
                    </div>

                    {/* Services Column */}
                    <div>
                        <h4 style={{
                            fontWeight: 600,
                            fontSize: '1rem',
                            color: 'white',
                            marginBottom: '1.25rem',
                        }}>Our Services</h4>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                            {footerLinks.services.map((link) => (
                                <li key={link.label} style={{ marginBottom: '0.75rem' }}>
                                    <a
                                        href={link.href}
                                        style={{
                                            color: 'rgba(255, 255, 255, 0.6)',
                                            textDecoration: 'none',
                                            fontSize: '0.9rem',
                                            transition: 'color 0.2s ease',
                                        }}
                                        onMouseEnter={(e) => e.target.style.color = '#22c55e'}
                                        onMouseLeave={(e) => e.target.style.color = 'rgba(255, 255, 255, 0.6)'}
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Quick Links Column */}
                    <div>
                        <h4 style={{
                            fontWeight: 600,
                            fontSize: '1rem',
                            color: 'white',
                            marginBottom: '1.25rem',
                        }}>Quick Links</h4>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                            {footerLinks.quickLinks.map((link) => (
                                <li key={link.label} style={{ marginBottom: '0.75rem' }}>
                                    <a
                                        href={link.href}
                                        style={{
                                            color: 'rgba(255, 255, 255, 0.6)',
                                            textDecoration: 'none',
                                            fontSize: '0.9rem',
                                            transition: 'color 0.2s ease',
                                        }}
                                        onMouseEnter={(e) => e.target.style.color = '#22c55e'}
                                        onMouseLeave={(e) => e.target.style.color = 'rgba(255, 255, 255, 0.6)'}
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Column */}
                    <div>
                        <h4 style={{
                            fontWeight: 600,
                            fontSize: '1rem',
                            color: 'white',
                            marginBottom: '1.25rem',
                        }}>Contact Info</h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                                <MapPin size={18} style={{ color: 'var(--primary)', marginTop: '2px', flexShrink: 0 }} />
                                <a
                                    href="https://maps.app.goo.gl/aewGTtKVqB2tb3U96"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={{
                                        color: 'rgba(255, 255, 255, 0.6)',
                                        fontSize: '0.9rem',
                                        lineHeight: 1.5,
                                        textDecoration: 'none',
                                        transition: 'color 0.2s ease',
                                    }}
                                    onMouseEnter={(e) => e.target.style.color = '#22c55e'}
                                    onMouseLeave={(e) => e.target.style.color = 'rgba(255, 255, 255, 0.6)'}
                                >
                                    Carsadang Bago II, Imus, 4103 Cavite
                                </a>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                <Phone size={18} style={{ color: 'var(--primary)', flexShrink: 0 }} />
                                <a
                                    href="tel:09178763349"
                                    style={{
                                        color: 'rgba(255, 255, 255, 0.6)',
                                        fontSize: '0.9rem',
                                        textDecoration: 'none',
                                    }}
                                >
                                    0917 876 3349
                                </a>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                <Clock size={18} style={{ color: 'var(--primary)', flexShrink: 0 }} />
                                <span style={{ color: 'rgba(255, 255, 255, 0.6)', fontSize: '0.9rem' }}>
                                    4:00 AM - 10:00 PM
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div style={{
                borderTop: '1px solid rgba(255, 255, 255, 0.1)',
            }}>
                <div className="container" style={{
                    padding: '1.5rem 1rem',
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '1rem',
                }}>
                    <p style={{
                        color: 'rgba(255, 255, 255, 0.5)',
                        fontSize: '0.85rem',
                        margin: 0,
                    }}>
                        © {currentYear} Urban Fresh Carbag. All rights reserved.
                    </p>
                    <p style={{
                        color: 'rgba(255, 255, 255, 0.5)',
                        fontSize: '0.85rem',
                        margin: 0,
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                    }}>
                        Made with <Heart size={14} fill="#ef4444" color="#ef4444" /> for the community
                    </p>
                </div>
            </div>
        </footer>
    );
}
