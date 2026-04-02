import { useState, useRef, useEffect } from "react";
import api from "../api/axios";

export default function ChatBox() {
    const [query, setQuery] = useState("");
    const [messages, setMessages] = useState([
        { role: "bot", text: "Hello! I am your HR Chatbot. How can I help you today?" }
    ]);
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            handleAsk();
        }
    };

    const handleAsk = async () => {
        if (!query.trim() || isLoading) return;
        
        const userQuery = query.trim();
        setMessages(prev => [...prev, { role: "user", text: userQuery }]);
        setQuery("");
        setIsLoading(true);

        try {
            const res = await api.post("/chat/ask", { query: userQuery });
            setMessages(prev => [...prev, { 
                role: "bot", 
                text: res.data.answer, 
                sources: res.data.sources || [] 
            }]);
        } catch (error) {
            setMessages(prev => [...prev, { 
                role: "bot", 
                text: "Something went wrong while connecting to the server. Please try again." 
            }]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <div style={styles.avatar}>HR</div>
                <div>
                    <h2 style={styles.headerTitle}>HR Assistant</h2>
                    <p style={styles.headerStatus}>Online • Ask about HR policies</p>
                </div>
            </div>

            <div style={styles.chatArea}>
                {messages.map((msg, index) => (
                    <div key={index} style={{
                        ...styles.messageWrapper,
                        justifyContent: msg.role === "user" ? "flex-end" : "flex-start"
                    }}>
                        {msg.role === "bot" && <div style={styles.botAvatarMessage}>HR</div>}
                        <div style={msg.role === "user" ? styles.userBubble : styles.botBubble}>
                            <p style={styles.messageText}>{msg.text}</p>
                            
                            {msg.sources && msg.sources.length > 0 && (
                                <div style={styles.sourcesContainer}>
                                    <span style={styles.sourcesTitle}>Sources:</span>
                                    {msg.sources.map((s, idx) => (
                                        <div key={idx} style={styles.sourceItem}>
                                            📄 {s.policy_name} <span style={styles.sourceDetails}>({s.source})</span>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                ))}
                
                {isLoading && (
                    <div style={{ ...styles.messageWrapper, justifyContent: "flex-start" }}>
                        <div style={styles.botAvatarMessage}>HR</div>
                        <div style={{ ...styles.botBubble, display: "flex", gap: "5px", alignItems: "center", padding: "12px 18px" }}>
                            <div style={styles.dot}></div>
                            <div style={{ ...styles.dot, animationDelay: "0.2s" }}></div>
                            <div style={{ ...styles.dot, animationDelay: "0.4s" }}></div>
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            <div style={styles.inputArea}>
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Type a message and press Enter..."
                    style={styles.input}
                    disabled={isLoading}
                />
            </div>

            <style>
                {`
                @keyframes bounce {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-4px); }
                }
                `}
            </style>
        </div>
    );
}

const styles = {
    container: {
        width: "100%",
        maxWidth: "500px",
        height: "80vh",
        maxHeight: "800px",
        backgroundColor: "#ffffff",
        borderRadius: "20px",
        boxShadow: "0 12px 28px rgba(0, 0, 0, 0.12), 0 4px 10px rgba(0, 0, 0, 0.08)",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
    },
    header: {
        backgroundColor: "#2b5a83",
        background: "linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)",
        color: "#fff",
        padding: "20px",
        display: "flex",
        alignItems: "center",
        gap: "15px",
    },
    avatar: {
        width: "45px",
        height: "45px",
        backgroundColor: "rgba(255, 255, 255, 0.2)",
        borderRadius: "50%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontWeight: "bold",
        fontSize: "18px",
        border: "2px solid rgba(255, 255, 255, 0.4)",
    },
    headerTitle: {
        margin: 0,
        fontSize: "18px",
        fontWeight: "600",
        letterSpacing: "0.5px",
    },
    headerStatus: {
        margin: "3px 0 0 0",
        fontSize: "13px",
        opacity: 0.8,
    },
    chatArea: {
        flex: 1,
        padding: "20px",
        overflowY: "auto",
        backgroundColor: "#f9fbfd",
        display: "flex",
        flexDirection: "column",
        gap: "12px",
    },
    messageWrapper: {
        display: "flex",
        width: "100%",
        alignItems: "flex-end",
        gap: "8px",
    },
    botAvatarMessage: {
        width: "30px",
        height: "30px",
        backgroundColor: "#1e3c72",
        color: "#fff",
        borderRadius: "50%",
        display: "flex",
        flexShrink: 0,
        alignItems: "center",
        justifyContent: "center",
        fontSize: "12px",
        fontWeight: "bold",
    },
    userBubble: {
        backgroundColor: "#2a5298",
        color: "#fff",
        maxWidth: "75%",
        padding: "12px 18px",
        borderRadius: "20px 20px 0px 20px",
        boxShadow: "0 2px 5px rgba(0,0,0,0.05)",
        lineHeight: "1.5",
        fontSize: "14px",
    },
    botBubble: {
        backgroundColor: "#ffffff",
        color: "#333",
        maxWidth: "75%",
        padding: "12px 18px",
        borderRadius: "20px 20px 20px 0px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
        border: "1px solid #edf1f5",
        lineHeight: "1.5",
        fontSize: "14px",
    },
    messageText: {
        margin: 0,
        whiteSpace: "pre-wrap",
    },
    sourcesContainer: {
        marginTop: "12px",
        paddingTop: "12px",
        borderTop: "1px solid #edf1f5",
        fontSize: "12px",
    },
    sourcesTitle: {
        fontWeight: "bold",
        color: "#666",
        marginBottom: "6px",
        display: "block",
    },
    sourceItem: {
        backgroundColor: "#f4f7f6",
        padding: "6px 10px",
        borderRadius: "8px",
        marginBottom: "4px",
        color: "#444",
        border: "1px solid #e1e8ed",
    },
    sourceDetails: {
        color: "#888",
        fontSize: "11px",
    },
    inputArea: {
        padding: "15px 20px",
        backgroundColor: "#ffffff",
        borderTop: "1px solid #edf1f5",
    },
    input: {
        width: "100%",
        padding: "15px 20px",
        borderRadius: "30px",
        border: "1px solid #d1d9e2",
        backgroundColor: "#f4f7f6",
        outline: "none",
        fontSize: "15px",
        transition: "border-color 0.2s, background-color 0.2s",
        boxSizing: "border-box",
    },
    dot: {
        width: "6px",
        height: "6px",
        backgroundColor: "#666",
        borderRadius: "50%",
        animation: "bounce 1s infinite",
    }
};