import React, { useState, useEffect } from 'react';
import { io } from 'socket.io-client';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Login from './components/Login';
import ChatRoom from './components/ChatRoom';

function App() {
    const [user, setUser] = useState(null);
    const [socket, setSocket] = useState(null);

    useEffect(() => {
        // Connect to production backend
        const newSocket = io('https://localchatservr.onrender.com');
        setSocket(newSocket);

        return () => newSocket.close();
    }, []);

    const handleLogin = (username) => {
        if (socket) {
            socket.emit('join', username);
            setUser(username);
        }
    };

    if (!socket) return <div className="flex items-center justify-center h-screen bg-gradient-to-br from-indigo-900 to-purple-900 text-white">Connecting...</div>;

    return (
        <div className="App font-sans antialiased text-gray-900">
            <ToastContainer theme="dark" position="top-right" />
            {!user ? (
                <Login onLogin={handleLogin} />
            ) : (
                <ChatRoom socket={socket} user={user} />
            )}
        </div>
    );
}

export default App;
