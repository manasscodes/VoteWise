import React, { useState, useRef, useEffect } from 'react';
import { sendChatMessage } from '../lib/api';

const Chat = () => {
  const [messages, setMessages] = useState([
    { role: 'ai', content: "Hi! I'm VoteWise. Ask me anything about Indian elections 🗳️" }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      // Create history from messages (excluding the newest user message which will be passed separately)
      // Gemini format expected by backend: [{"role": "user", "content": "..."}, {"role": "ai", "content": "..."}]
      const reply = await sendChatMessage(input, messages);
      setMessages(prev => [...prev, { role: 'ai', content: reply }]);
    } catch (error) {
      console.error('Chat error:', error);
      setMessages(prev => [...prev, { role: 'ai', content: "I'm having trouble connecting right now. Please try again later." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-160px)] relative">
      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto pb-24 space-y-4 pr-2">
        {messages.map((msg, index) => (
          <div 
            key={index} 
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div 
              className={`max-w-[85%] px-4 py-3 rounded-2xl border text-sm leading-relaxed ${
                msg.role === 'user' 
                  ? 'bg-[#FF6B00]/10 border-[#FF6B00]/20 text-white rounded-tr-none' 
                  : 'bg-[#1A1A1A] border-[#2A2A2A] text-white rounded-tl-none'
              }`}
            >
              {msg.content}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-[#1A1A1A] border border-[#2A2A2A] px-4 py-2 rounded-2xl rounded-tl-none text-white text-sm">
              <span className="animate-pulse">...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area - Fixed at bottom of main container */}
      <div className="absolute bottom-0 left-0 w-full bg-[#0F0F0F] pt-4 pb-2">
        <form onSubmit={handleSend} className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask a question..."
            className="flex-1 bg-[#1A1A1A] border border-[#2A2A2A] rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-[#FF6B00] transition-colors"
            disabled={loading}
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="bg-[#FF6B00] text-white px-6 py-3 rounded-lg font-medium text-sm hover:bg-[#E66000] disabled:opacity-50 disabled:hover:bg-[#FF6B00] transition-all"
          >
            Send
          </button>
        </form>
        <p className="text-[10px] text-[#888888] text-center mt-3 uppercase tracking-widest opacity-50">
          Powered by Gemini 2.0 Flash
        </p>
      </div>
    </div>
  );
};

export default Chat;
