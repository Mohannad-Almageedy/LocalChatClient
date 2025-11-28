import React, { useState, useRef } from 'react';
import { FaPaperPlane, FaImage, FaMicrophone, FaStop, FaSmile } from 'react-icons/fa';
import EmojiPicker from 'emoji-picker-react';
import { motion, AnimatePresence } from 'framer-motion';

const MessageInput = ({ onSendMessage }) => {
    const [text, setText] = useState('');
    const [showEmoji, setShowEmoji] = useState(false);
    const [isRecording, setIsRecording] = useState(false);
    const mediaRecorderRef = useRef(null);
    const audioChunksRef = useRef([]);

    const handleSend = (e) => {
        e.preventDefault();
        if (text.trim()) {
            onSendMessage(text, null);
            setText('');
            setShowEmoji(false);
        }
    };

    const handleEmojiClick = (emojiObject) => {
        setText((prev) => prev + emojiObject.emoji);
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            onSendMessage('', file);
        }
    };

    const startRecording = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            const mediaRecorder = new MediaRecorder(stream);
            mediaRecorderRef.current = mediaRecorder;
            audioChunksRef.current = [];

            mediaRecorder.ondataavailable = (event) => {
                if (event.data.size > 0) {
                    audioChunksRef.current.push(event.data);
                }
            };

            mediaRecorder.onstop = () => {
                const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
                const audioFile = new File([audioBlob], "voice_note.webm", { type: 'audio/webm' });
                onSendMessage('', audioFile);
                stream.getTracks().forEach(track => track.stop());
            };

            mediaRecorder.start();
            setIsRecording(true);
        } catch (err) {
            console.error("Error accessing microphone:", err);
            alert("Could not access microphone.");
        }
    };

    const stopRecording = () => {
        if (mediaRecorderRef.current && isRecording) {
            mediaRecorderRef.current.stop();
            setIsRecording(false);
        }
    };

    return (
        <div className="p-4 md:p-6 bg-gradient-to-t from-black/40 to-transparent relative z-20">
            <AnimatePresence>
                {showEmoji && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="absolute bottom-24 left-4 md:left-6 z-50 shadow-2xl rounded-2xl overflow-hidden"
                    >
                        <EmojiPicker onEmojiClick={handleEmojiClick} theme="dark" />
                    </motion.div>
                )}
            </AnimatePresence>

            <form onSubmit={handleSend} className="flex items-center gap-2 md:gap-4 max-w-4xl mx-auto">
                <div className="flex-1 bg-white/10 backdrop-blur-md border border-white/20 rounded-full p-1 pl-4 flex items-center shadow-lg transition-all focus-within:bg-white/20 focus-within:border-white/40 focus-within:shadow-pink-500/20">
                    <button
                        type="button"
                        onClick={() => setShowEmoji(!showEmoji)}
                        className="text-white/60 hover:text-yellow-400 transition p-2"
                    >
                        <FaSmile size={20} />
                    </button>

                    <label className="cursor-pointer text-white/60 hover:text-blue-400 transition p-2">
                        <FaImage size={20} />
                        <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
                    </label>

                    <input
                        type="text"
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        placeholder="Type a message..."
                        className="flex-1 bg-transparent border-none focus:ring-0 text-white placeholder-white/50 px-2 py-3"
                    />

                    {text.trim() ? (
                        <motion.button
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            type="submit"
                            className="bg-gradient-to-r from-pink-500 to-violet-600 text-white p-3 rounded-full m-1 shadow-lg hover:shadow-pink-500/40 transition-all"
                        >
                            <FaPaperPlane size={16} />
                        </motion.button>
                    ) : (
                        <motion.button
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            type="button"
                            onClick={isRecording ? stopRecording : startRecording}
                            className={`p-3 rounded-full m-1 transition-all shadow-lg ${isRecording
                                    ? 'bg-red-500 text-white animate-pulse shadow-red-500/40'
                                    : 'bg-white/10 text-white/60 hover:bg-white/20 hover:text-red-400'
                                }`}
                        >
                            {isRecording ? <FaStop size={16} /> : <FaMicrophone size={16} />}
                        </motion.button>
                    )}
                </div>
            </form>
        </div>
    );
};

export default MessageInput;
