import { useState } from 'react';
import { ClipboardList, X, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ShoppingList({ items, onRemove }) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <div className="fab-container">
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="fab"
                    aria-label="Open Shopping List"
                >
                    <ClipboardList size={24} />
                    {items.length > 0 && (
                        <span className="fab-badge">
                            {items.length}
                        </span>
                    )}
                </button>
            </div>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 50, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 50, scale: 0.9 }}
                        className="shopping-list-popover"
                    >
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="font-display font-medium text-lg">My Palengke List</h3>
                            <button onClick={() => setIsOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer' }} className="text-gray-500">
                                <X size={20} />
                            </button>
                        </div>

                        {items.length === 0 ? (
                            <p className="text-gray-500 text-center py-4 text-sm">Add items to plan your visit.</p>
                        ) : (
                            <ul className="mb-4 space-y-3" style={{ maxHeight: '250px', overflowY: 'auto' }}>
                                {items.map((item, idx) => (
                                    <li key={`${item.id}-${idx}`} className="list-item">
                                        <img src={item.image} alt={item.name} style={{ width: 40, height: 40, objectFit: 'contain' }} />
                                        <div style={{ flex: 1 }}>
                                            <p className="font-medium text-sm">{item.name}</p>
                                            <p className="text-xs text-gray-500">{item.price}</p>
                                        </div>
                                        <button
                                            onClick={() => onRemove(item.id)}
                                            style={{ background: 'none', border: 'none', cursor: 'pointer' }}
                                            className="text-red-400"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        )}

                        {items.length > 0 && (
                            <button
                                onClick={() => alert("List saved to phone! (Demo)")}
                                className="btn btn-primary"
                                style={{ width: '100%', borderRadius: '0.75rem', fontSize: '0.875rem' }}
                            >
                                Save List to Phone
                            </button>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
