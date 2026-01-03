import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

const products = [
    { id: 1, name: 'Fresh Tomato', price: '₱8.50', image: '/products/tomato.png', unit: '/ 500g' },
    { id: 2, name: 'Red Capsicum', price: '₱10.00', image: '/products/capsicum.png', unit: '/ pc' },
    { id: 3, name: 'Fresh Cucumber', price: '₱5.50', image: '/products/cucumber.png', unit: '/ pc' },
];

export default function WeeklySpecials({ onAdd }) {

    return (
        <section className="section bg-subtle" id="specials">
            <div className="container">
                <div className="text-center mb-12">
                    <span className="text-accent font-semibold tracking-wider uppercase text-sm">Fresh Picks</span>
                    <h2 className="text-3xl md:text-4xl mt-2 mb-4 font-display">Available in store today.<br />Come visit us!</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {products.map((product, index) => (
                        <motion.div
                            key={product.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="product-card"
                        >
                            <div className="product-image-container">
                                <img src={product.image} alt={product.name} />
                            </div>
                            <div className="product-details">
                                <h3 className="font-display text-xl">{product.name}</h3>
                                <div className="flex items-center gap-2 mt-2 mb-4">
                                    <span className="text-yellow-400">★</span>
                                    <span className="text-sm text-gray-500">4.5</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <div className="price">
                                        <span className="text-xl font-bold text-primary">{product.price}</span>
                                        <span className="text-xs text-gray-500 uppercase tracking-wide ml-1">In-Store</span>
                                    </div>
                                    <button onClick={() => onAdd(product)} className="btn-icon-add" aria-label="Save to Checklist">
                                        <Heart size={20} />
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
