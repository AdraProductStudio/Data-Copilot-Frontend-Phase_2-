import React, { useEffect, useRef, useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../../stylesheets/Chat.css';
import { LuSend } from "react-icons/lu";
import { RxPerson } from "react-icons/rx";
import { Slide, toast } from 'react-toastify';


const Chat = () => {



    const [messages, setMessages] = useState([
        { text: "Hi! How can I help you?", sender: "bot", time: currentTime(new Date()) },
    ]);
    const [input, setInput] = useState("");
    const chatEndRef = useRef(null);

    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);


    function currentTime(date) {
        let hours = date.getHours()
        const ampm = hours >= 12 ? 'PM' : 'AM';
        hours = hours % 12 || 12;
        hours = hours < 10 ? `0${hours}` : hours
        let minutes = date.getMinutes()
        minutes = minutes < 10 ? `0${minutes}` : minutes
        const time = `${hours}:${minutes} ${ampm}`
        return time
    }



    const handleSend = () => {
        if (!input.trim()) {
            toast.warn('Message sh');
            return;
        }

        setMessages((prev) => [...prev, { text: input, sender: "user", time: currentTime(new Date()) }]);
        setInput("");

        setTimeout(() => {
            setMessages((prev) => [
                ...prev,
                { text: "This is a bot reply!", sender: "bot", time: currentTime(new Date()) },
            ]);
        }, 1000);
    };

    const handleKeyDown = (e) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    return (
        <div className="d-flex flex-column " style={{ height: "100%" }}>
            <div className="flex-grow-1 p-3 overflow-auto">
                {messages.map((msg, index) => (
                    <div
                        key={index}
                        className={`d-flex align-items-end mb-5 ${msg.sender === "user" ? "justify-content-end" : "justify-content-start"}`}
                    >
                        {/* Bot message - avatar left */}
                        {msg.sender === "bot" && (
                            <>
                                <div className="avatar bot-avatar me-2">🤖</div>
                                <div className="px-4 py-4 rounded text-break" style={{ maxWidth: "70%", backgroundColor: '#f1f4f9' }}>
                                    <p>{msg.text}</p>
                                    <p className="mb-0 text-12 text-grey-1 ">{msg?.time}</p>

                                </div>
                            </>
                        )}

                        {/* User message - avatar right */}
                        {msg.sender === "user" && (
                            <>
                                <div
                                    className="px-4 py-4 rounded text-white text-break message-text"
                                    style={{ maxWidth: "70%", backgroundColor: '#0f172a' }}
                                >
                                    <p >{msg.text}</p>
                                    <p className="mb-0 text-12 text-grey-1 text-end">{msg?.time}</p>

                                </div>
                                <div className="avatar user-avatar ms-2">
                                    <RxPerson />
                                </div>
                            </>
                        )}
                    </div>
                ))}
                <div ref={chatEndRef} />
            </div>

            <div className="d-flex border-top p-3 gap-3">
                <textarea
                    rows={2}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    className="form-control"
                    placeholder="Type your message..."

                />
                <button disabled={!input} onClick={() => handleSend()} className="btn btn-secondary" style={{  width: '4rem' }}>
                    <LuSend color='#fff' size={25} />
                </button>
            </div>
        </div>
    );
};

export default Chat;
