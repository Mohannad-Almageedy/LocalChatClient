import React from 'react';
import { FaUserCircle } from 'react-icons/fa';
import { motion } from 'framer-motion';

const UserList = ({ users, currentUser }) => {
    return (
        <div className="flex flex-col h-full p-4">
            <div className="mb-6 px-2">
                <h2 className="text-lg font-bold text-white/90 uppercase tracking-wider text-xs">Online Users ({users.length})</h2>
            </div>
            <div className="flex-1 overflow-y-auto space-y-2 pr-2 custom-scrollbar">
                {users.map((u, index) => (
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                        key={u.id}
                        className={`flex items-center p-3 rounded-xl transition-all ${u.username === currentUser
                                ? 'bg-white/20 border border-white/30 shadow-lg'
                                : 'hover:bg-white/10 border border-transparent hover:border-white/10'
                            }`}
                    >
                        <div className="relative">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold ${u.username === currentUser ? 'bg-gradient-to-br from-pink-500 to-orange-400' : 'bg-gradient-to-br from-blue-500 to-cyan-400'
                                }`}>
                                {u.username.charAt(0).toUpperCase()}
                            </div>
                            <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 rounded-full border-2 border-gray-900"></div>
                        </div>
                        <div className="ml-3">
                            <p className={`text-sm font-medium ${u.username === currentUser ? 'text-white' : 'text-white/80'}`}>
                                {u.username}
                            </p>
                            {u.username === currentUser && <p className="text-xs text-white/50">You</p>}
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default UserList;
