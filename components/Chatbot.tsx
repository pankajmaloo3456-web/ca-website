
import React, { useState, useRef, useEffect } from 'react';
// Fix: Import GoogleGenAI and Chat types from @google/genai
import { GoogleGenAI, Chat } from '@google/genai';
import { Course, Faculty } from '../types';

interface ChatbotProps {
    courses: Course[];
    faculties: Faculty[];
}

interface Message {
    role: 'user' | 'model';
    text: string;
}

const ChatbotIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 24 24" fill="currentColor">
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8.5z"/>
    </svg>
);

const CloseIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
);

const SendIcon: React.FC = () => (
     <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="22" y1="2" x2="11" y2="13"></line>
        <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
    </svg>
);

// Basic markdown to HTML conversion for lists and bold text
const parseMarkdown = (text: string) => {
    let html = text
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') // Bold
        .replace(/\*(.*?)\*/g, '<em>$1</em>');

    // Handle lists
    html = html.replace(/^\* (.*$)/gm, '<li class="list-disc list-inside my-1">$1</li>');
    html = html.replace(/(<li>.*<\/li>)/gs, '<ul>$1</ul>');
    html = html.replace(/<\/ul>\s?<ul>/g, ''); // Join adjacent lists

    return html.replace(/\n/g, '<br />');
};


const Chatbot: React.FC<ChatbotProps> = ({ courses, faculties }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        { role: 'model', text: "Hello! I'm your AI course advisor for BBBirtuals. How can I help you find the perfect CA, CS, or CMA course today?" }
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [chat, setChat] = useState<Chat | null>(null);
    const chatContainerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (chatContainerRef.current) {
            chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
        }
    }, [messages, isLoading]);
    
    useEffect(() => {
        const initChat = () => {
            if (!process.env.API_KEY) {
                console.error("API_KEY environment variable not set. Chatbot is disabled.");
                return;
            }
            // Fix: Initialize GoogleGenAI with the required object structure
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

            const courseInfo = courses.map(c => `ID: ${c.id}, Title: ${c.title}, Category: ${c.category}, Subject: ${c.subject}, Faculty: ${c.faculty.name}, Price: ${c.price}`).join('\n');
            const facultyInfo = faculties.map(f => `ID: ${f.id}, Name: ${f.name}, Specialization: ${f.specialization.join(', ')}`).join('\n');

            const systemInstruction = `You are a friendly and helpful AI course advisor for an online learning platform called "BBBirtuals". 
Your goal is to help students find the best courses for CA (Chartered Accountancy), CS (Company Secretary), and CMA (Cost and Management Accountancy).
You must use the provided course and faculty data to answer questions. Do not invent courses or faculties.
Keep your answers concise and helpful. When recommending a course, mention its title, faculty, and price.
Here is the available data:
[COURSES]
${courseInfo}
[FACULTIES]
${facultyInfo}
`;
            
            // Fix: Use the recommended ai.chats.create method to start a chat session
            const chatSession = ai.chats.create({
                model: 'gemini-2.5-flash',
                config: {
                    systemInstruction,
                },
            });
            setChat(chatSession);
        };
        initChat();
    }, [courses, faculties]);


    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || isLoading || !chat) return;

        const userMessage: Message = { role: 'user', text: input };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        try {
            // Fix: Use the recommended chat.sendMessageStream for streaming responses
            const stream = await chat.sendMessageStream({ message: input });
            let modelResponse = '';
            setMessages(prev => [...prev, { role: 'model', text: '' }]);

            for await (const chunk of stream) {
                // Fix: Access the text directly from the chunk
                const chunkText = chunk.text;
                modelResponse += chunkText;
                setMessages(prev => {
                    const newMessages = [...prev];
                    newMessages[newMessages.length - 1].text = modelResponse;
                    return newMessages;
                });
            }
        } catch (error) {
            console.error("Error sending message to Gemini API:", error);
            setMessages(prev => [...prev, { role: 'model', text: "Sorry, I'm having trouble connecting. Please try again later." }]);
        } finally {
            setIsLoading(false);
        }
    };

    if (!process.env.API_KEY) {
        return null;
    }

    return (
        <>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="fixed bottom-6 right-6 bg-secondary text-white p-4 rounded-full shadow-lg hover:bg-opacity-90 transition-transform transform hover:scale-110 z-50"
                aria-label="Toggle Chatbot"
            >
                {isOpen ? <CloseIcon /> : <ChatbotIcon />}
            </button>

            {isOpen && (
                <div className="fixed bottom-24 right-6 w-full max-w-sm h-[70vh] max-h-[600px] bg-white rounded-lg shadow-2xl flex flex-col z-50 animate-fade-in-up">
                    <header className="bg-accent text-white p-4 flex justify-between items-center rounded-t-lg">
                        <h3 className="font-bold text-lg">BBBirtuals AI Advisor</h3>
                    </header>
                    <div ref={chatContainerRef} className="flex-grow p-4 overflow-y-auto bg-gray-50 space-y-4">
                        {messages.map((msg, index) => (
                            <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div
                                    className={`rounded-lg px-4 py-2 max-w-xs text-sm shadow-sm ${msg.role === 'user' ? 'bg-primary text-white' : 'bg-white text-gray-800'}`}
                                    dangerouslySetInnerHTML={{ __html: parseMarkdown(msg.text) }}
                                >
                                </div>
                            </div>
                        ))}
                        {isLoading && (
                            <div className="flex justify-start">
                                <div className="bg-white text-gray-800 rounded-lg px-4 py-2 shadow-sm">
                                    <div className="flex items-center space-x-1">
                                       <span className="h-2 w-2 bg-gray-400 rounded-full animate-pulse [animation-delay:-0.3s]"></span>
                                       <span className="h-2 w-2 bg-gray-400 rounded-full animate-pulse [animation-delay:-0.15s]"></span>
                                       <span className="h-2 w-2 bg-gray-400 rounded-full animate-pulse"></span>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                    <form onSubmit={handleSendMessage} className="p-3 border-t flex items-center bg-white rounded-b-lg">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Ask about a course..."
                            className="w-full px-3 py-2 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-primary"
                            disabled={isLoading}
                        />
                        <button type="submit" className="bg-primary text-white p-3 rounded-r-md hover:bg-opacity-90 disabled:bg-gray-400 disabled:cursor-not-allowed" disabled={isLoading || !input.trim()}>
                            <SendIcon />
                        </button>
                    </form>
                </div>
            )}
        </>
    );
};

export default Chatbot;
