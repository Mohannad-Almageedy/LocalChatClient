import React, { useState, useEffect } from 'react';
import UserList from './UserList';
import MessageList from './MessageList';
import MessageInput from './MessageInput';
import { FaBars, FaTimes } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';

import { toast } from 'react-toastify';

const ChatRoom = ({ socket, user }) => {
    const [users, setUsers] = useState([]);
    const [messages, setMessages] = useState([]);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    useEffect(() => {
        socket.on('userList', (userList) => {
            setUsers(userList);
        });

        socket.on('message', (message) => {
            setMessages((prev) => [...prev, message]);
            if (message.user === 'System') {
                toast.info(message.text, {
                    position: "top-center",
                    autoClose: 3000,
                    hideProgressBar: false,
                    closeOnClick: true,
                    pauseOnHover: true,
                    draggable: true,
                    progress: undefined,
                    theme: "dark",
                });
            }
        });

        return () => {
            socket.off('userList');
            socket.off('message');
        };
    }, [socket]);

    const handleSendMessage = (text, file) => {
        if (file) {
            const formData = new FormData();
            formData.append('file', file);

            fetch(`https://localchatservr.onrender.com/api/upload`, {
                method: 'POST',
                body: formData
            })
                .then(res => res.json())
                .then(data => {
                    const msg = {
                        user: user,
                        text: text,
                        fileUrl: data.fileUrl,
                        fileType: data.type,
                        timestamp: new Date()
                    };
                    socket.emit('sendMessage', msg);
                })
                .catch(err => console.error(err));
        } else if (text.trim()) {
            socket.emit('sendMessage', {
                user: user,
                text: text,
                timestamp: new Date()
            });
        }
    };

    return (
        <div className="flex h-screen overflow-hidden relative">
            {/* Mobile Sidebar Toggle */}
            <button
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                className="md:hidden absolute top-4 left-4 z-50 text-white bg-white/20 p-2 rounded-full backdrop-blur-md"
            >
                {isSidebarOpen ? <FaTimes /> : <FaBars />}
            </button>

            {/* Sidebar (Desktop & Mobile) */}
            <AnimatePresence>
                {(isSidebarOpen || window.innerWidth >= 768) && (
                    <motion.div
                        initial={{ x: -300 }}
                        animate={{ x: 0 }}
                        exit={{ x: -300 }}
                        className={`fixed md:relative z-40 h-full w-72 bg-black/20 backdrop-blur-xl border-r border-white/10 md:translate-x-0 ${!isSidebarOpen && 'hidden md:block'}`}
                    >
                        <UserList users={users} currentUser={user} />
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Main Chat Area */}
            <div className="flex-1 flex flex-col h-full relative">
                <header className="h-16 bg-white/5 backdrop-blur-md border-b border-white/10 flex items-center justify-center md:justify-between px-6 shadow-sm z-30">
                    <h1 className="text-xl font-bold text-white tracking-wide">Local Chat</h1>
                    <div className="hidden md:block text-sm text-white/70">
                        Logged in as <span className="font-bold text-white">{user}</span>
                    </div>
                </header>

                <MessageList messages={messages} currentUser={user} />
                <MessageInput onSendMessage={handleSendMessage} />
            </div>
        </div>
    );
};

export default ChatRoom;
