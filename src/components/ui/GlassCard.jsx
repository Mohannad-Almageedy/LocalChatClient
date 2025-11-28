import React from 'react';
import { motion } from 'framer-motion';

const GlassCard = ({ children, className = '', ...props }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className={`backdrop-blur-xl bg-white/10 border border-white/20 shadow-2xl rounded-2xl ${className}`}
            {...props}
        >
            {children}
        </motion.div>
    );
};

export default GlassCard;
