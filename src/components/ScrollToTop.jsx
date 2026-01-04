import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

export default function ScrollToTop() {
    const [isVisible, setIsVisible] = useState(false);
    const [scrollProgress, setScrollProgress] = useState(0);

    useEffect(() => {
        const toggleVisibility = () => {
            const scrolled = window.scrollY;
            const height = document.documentElement.scrollHeight - window.innerHeight;
            const progress = (scrolled / height) * 100;

            setScrollProgress(progress);
            setIsVisible(scrolled > 400);
        };

        window.addEventListener('scroll', toggleVisibility);
        return () => window.removeEventListener('scroll', toggleVisibility);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        });
    };

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.button
                    initial={{ opacity: 0, scale: 0.5, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.5, y: 20 }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={scrollToTop}
                    style={{
                        position: 'fixed',
                        bottom: '2rem',
                        right: '2rem',
                        width: '56px',
                        height: '56px',
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, #16a34a 0%, #15803d 100%)',
                        color: 'white',
                        border: 'none',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 10px 30px rgba(22, 163, 74, 0.4)',
                        zIndex: 100,
                        overflow: 'hidden',
                    }}
                    aria-label="Scroll to top"
                >
                    {/* Progress Ring */}
                    <svg
                        style={{
                            position: 'absolute',
                            width: '100%',
                            height: '100%',
                            transform: 'rotate(-90deg)',
                        }}
                    >
                        <circle
                            cx="28"
                            cy="28"
                            r="26"
                            fill="none"
                            stroke="rgba(255,255,255,0.3)"
                            strokeWidth="3"
                        />
                        <motion.circle
                            cx="28"
                            cy="28"
                            r="26"
                            fill="none"
                            stroke="white"
                            strokeWidth="3"
                            strokeLinecap="round"
                            strokeDasharray={163.36}
                            strokeDashoffset={163.36 - (163.36 * scrollProgress) / 100}
                            style={{ transition: 'stroke-dashoffset 0.1s ease' }}
                        />
                    </svg>
                    <motion.div
                        animate={{ y: [0, -3, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                    >
                        <ArrowUp size={24} />
                    </motion.div>
                </motion.button>
            )}
        </AnimatePresence>
    );
}
