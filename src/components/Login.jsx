import React, { useState } from 'react';
import GlassCard from './ui/GlassCard';
import { motion } from 'framer-motion';

const Login = ({ onLogin }) => {
    const [username, setUsername] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (username.trim()) {
            onLogin(username);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-4">
            <GlassCard className="p-8 w-full max-w-md">
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                >
                    <h2 className="text-4xl font-bold mb-2 text-center text-white tracking-tight">Welcome</h2>
                    <p className="text-center text-white/70 mb-8">Enter your name to join the local network</p>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <input
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                placeholder="Display Name"
                                className="w-full p-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-pink-500 transition-all backdrop-blur-sm"
                                required
                            />
                        </div>
                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            type="submit"
                            className="w-full bg-gradient-to-r from-pink-500 to-violet-600 text-white font-bold p-4 rounded-xl shadow-lg hover:shadow-pink-500/30 transition-all"
                        >
                            Join Chat
                        </motion.button>
                    </form>
                </motion.div>
            </GlassCard>
        </div>
    );
};

export default Login;
