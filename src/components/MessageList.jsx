import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const MessageList = ({ messages, currentUser }) => {
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const formatTime = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    return (
        <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6 custom-scrollbar">
            {messages.map((msg, index) => {
                const isOwn = msg.user === currentUser;
                const isSystem = msg.user === 'System';

                if (isSystem) {
                    return (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            key={index}
                            className="flex justify-center"
                        >
                            <span className="text-xs font-medium text-white/50 bg-black/20 px-4 py-1 rounded-full backdrop-blur-sm border border-white/5">
                                {msg.text}
                            </span>
                        </motion.div>
                    );
                }

                return (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        key={index}
                        className={`flex ${isOwn ? 'justify-end' : 'justify-start'}`}
                    >
                        <div className={`flex max-w-[85%] md:max-w-[70%] ${isOwn ? 'flex-row-reverse' : 'flex-row'}`}>
                            {/* Avatar */}
                            <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white shadow-md ${isOwn ? 'ml-2 bg-gradient-to-br from-pink-500 to-orange-400' : 'mr-2 bg-gradient-to-br from-blue-500 to-cyan-400'
                                }`}>
                                {msg.user.charAt(0).toUpperCase()}
                            </div>

                            {/* Bubble */}
                            <div className={`relative p-3 md:p-4 rounded-2xl shadow-lg backdrop-blur-sm border ${isOwn
                                    ? 'bg-white/20 border-white/20 text-white rounded-tr-none'
                                    : 'bg-black/40 border-white/10 text-white/90 rounded-tl-none'
                                }`}>
                                {!isOwn && <div className="text-xs font-bold mb-1 text-blue-300">{msg.user}</div>}

                                {msg.fileUrl && (
                                    <div className="mb-2 rounded-lg overflow-hidden border border-white/10">
                                        {msg.fileType?.startsWith('image/') ? (
                                            <img src={`https://localchatservr.onrender.com${msg.fileUrl}`} alt="Shared" className="max-h-60 object-cover w-full" />
                                        ) : msg.fileType?.startsWith('audio/') ? (
                                            <div className="p-2 bg-white/10">
                                                <audio controls src={`https://localchatservr.onrender.com${msg.fileUrl}`} className="w-full h-8" />
                                            </div>
                                        ) : (
                                            <a href={`https://localchatservr.onrender.com${msg.fileUrl}`} target="_blank" rel="noopener noreferrer" className="block p-3 bg-white/10 hover:bg-white/20 transition underline text-sm">
                                                Download File
                                            </a>
                                        )}
                                    </div>
                                )}

                                {msg.text && <p className="break-words leading-relaxed text-sm md:text-base">{msg.text}</p>}

                                <div className={`text-[10px] mt-1 text-right ${isOwn ? 'text-white/60' : 'text-white/40'}`}>
                                    {formatTime(msg.timestamp)}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                );
            })}
            <div ref={messagesEndRef} />
        </div>
    );
};

export default MessageList;
