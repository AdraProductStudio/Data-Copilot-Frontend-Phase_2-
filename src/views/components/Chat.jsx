import React, { useContext, useEffect, useRef, useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../../stylesheets/Chat.css';
import { LuSend } from "react-icons/lu";
import { RxPerson } from "react-icons/rx";
import { Slide, toast } from 'react-toastify';
import axios from 'axios';
import GlobalContext from '../../hooks/GlobalContext';

const URL = `${import.meta.env.VITE_REACT_APP_API_URL}`

const Chat = () => {

    const {
        selectedSource,
        handleSelectSource,
        conversationId,
        setConversationId
    } = useContext(GlobalContext)

    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false); // ✅ New state
    const chatEndRef = useRef(null);
    const inputRef = useRef(null)



    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, loading]);

    useEffect(() => {
        if (inputRef.current) {
            inputRef.current.focus();
        }
    }, [messages]);

    useEffect(() => {
        sendWelcomeMessage();
    }, []);

    function currentTime(date) {
        let hours = date.getHours();
        const ampm = hours >= 12 ? 'PM' : 'AM';
        hours = hours % 12 || 12;
        hours = hours < 10 ? `0${hours}` : hours;
        let minutes = date.getMinutes();
        minutes = minutes < 10 ? `0${minutes}` : minutes;
        return `${hours}:${minutes} ${ampm}`;
    }

    const sendWelcomeMessage = async () => {
        try {
            setLoading(true); // ✅ Show typing
            const payload = { msg: "Hi", conversation_id: "" };

            await new Promise(resolve => setTimeout(resolve, 1000));

            const response = await axios.post(`${URL}/chat`, payload);

            if (response.data?.data?.conversation_id) {
                setConversationId(response.data.data.conversation_id);
            }

            if (response.data?.data?.response) {

                setMessages(prev => [
                    ...prev,
                    {
                        text: response.data.data.response,
                        sender: "bot",
                        time: currentTime(new Date()),
                        dataSources: response.data.data.data_source || [] // ✅ Store here
                    }
                ]);
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleSend = async () => {
        if (!input.trim()) {
            toast.warn('Please enter a message');
            return;
        }

        const messageText = input.trim();
        setMessages(prev => [
            ...prev,
            { text: messageText, sender: "user", time: currentTime(new Date()) }
        ]);
        setInput("");

        try {
            setLoading(true);
            const payload = { msg: messageText, conversation_id: conversationId };

            const response = await axios.post(`${URL}/chat`, payload);
            console.log("User message response:", response.data);

            if (response.data?.data?.response) {
                setMessages(prev => [
                    ...prev,
                    {
                        text: response.data.data.response,
                        sender: "bot",
                        time: currentTime(new Date()),
                        dataSources: response.data.data.data_source || []
                    }
                ]);

            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };



    return (
        <div className="d-flex flex-column" style={{ height: "100%" }}>
            <div className="flex-grow-1 p-3 overflow-auto">
                {messages.map((msg, index) => (
                    <div
                        key={index}
                        className={`d-flex align-items-end mb-5 ${msg.sender === "user" ? "justify-content-end" : "justify-content-start"}`}
                    >
                        {msg.sender === "bot" && (
                            <div className='d-flex align-items-end '>
                                <div className="avatar bot-avatar me-2">🤖</div>
                                <div className="px-4 py-4 rounded text-break" style={{ maxWidth: "70%", backgroundColor: '#f1f4f9' }}>
                                    <p>{msg.text}</p>

                                    {/* ✅ Show buttons only if dataSources available */}
                                    {msg.dataSources?.length > 0 && (
                                        <div className="d-flex flex-column gap-2 mt-2 mb-3">
                                            <ul>
                                                {msg.dataSources.map((source, i) => (
                                                    <li
                                                        key={i}
                                                    // className={`btn btn-sm text-start ${selectedSource === source ? 'bg-primary text-white' : 'btn-outline-primary'}`}
                                                    >
                                                        {source}
                                                    </li>
                                                ))}
                                            </ul>

                                        </div>
                                    )}
                                    <p className="mb-0 text-12 text-grey-1">{msg.time}</p>
                                </div>
                            </div>
                        )}

                        {msg.sender === "user" && (
                            <>
                                <div
                                    className="px-4 py-4 rounded text-white text-break message-text"
                                    style={{ maxWidth: "70%", backgroundColor: '#0f172a' }}
                                >
                                    <p>{msg.text}</p>
                                    <p className="mb-0 text-12 text-grey-1 text-end">{msg.time}</p>
                                </div>
                                <div className="avatar user-avatar ms-2">
                                    <RxPerson />
                                </div>
                            </>
                        )}
                    </div>
                ))}

                {/* ✅ Bot typing indicator */}
                {loading && (
                    <div className="d-flex align-items-end mb-5 justify-content-start">
                        <div className="avatar bot-avatar me-2">🤖</div>
                        <div className="px-4 py-3 rounded text-break" style={{ maxWidth: "70%", backgroundColor: '#f1f4f9', fontStyle: 'italic', opacity: 0.7 }}>
                            <div className="dots-loader">
                                <span></span>
                                <span></span>
                                <span></span>
                            </div>
                        </div>
                    </div>
                )}

                <div ref={chatEndRef} />
            </div>

            <div className="d-flex border-top p-3 gap-3">
                <textarea
                    ref={inputRef}
                    rows={2}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    className="form-control"
                    placeholder="Type your message..."
                    disabled={loading}
                />
                <button
                    disabled={!input}
                    onClick={handleSend}
                    className="btn btn-secondary"
                    style={{ width: '4rem' }}
                >
                    <LuSend color="#fff" size={25} />
                </button>
            </div>
        </div>
    );
};

export default Chat;
