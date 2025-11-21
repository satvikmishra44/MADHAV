import React, { useState, useRef, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import TextareaAutosize from 'react-textarea-autosize';

const backendUrl = 'http://localhost:8000';

const Chat = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: 'assistant',
      content: 'Hey Parth, Poocho, Kya Jaanna Chahte Ho?',
      timestamp: new Date(),
      sources: []
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if(!inputText.trim()) return ;
    const userMessage = {
      id: messages.length + 1,
      role: 'user',
      content: inputText,
      timestamp: new Date(),
    };

    setMessages([...messages, userMessage]);
    setInputText('');
    setIsTyping(true);

    const aiMessage = {
      id: messages.length + 2,
      role: 'assistant',
      content: "",
      timestamp: new Date()
    }
    setMessages(prev => [...prev, aiMessage]);

    try{
      const res = await fetch(`${backendUrl}/query/stream`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          query: userMessage.content,
          history: messages.slice(1).slice(-4)
        })
      });
      if(!res.ok){
        throw new Error("Network Response Wasn't Ok");
      }
      if(!res.body){
        throw new Error("ReadableStream Not Supported");
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let partialText = "";

      while(true){
        const {done, value} = await reader.read();
        if(done){
          break;
        }

        partialText += decoder.decode(value, {stream: true});

        setMessages((prev) => {
          const updated = [...prev];
          const idx = updated.findIndex((msg) => msg.id === aiMessage.id);
          if(idx !== -1){
            updated[idx].content = partialText;
            return updated
          }
        })
      }
    } catch(err){
        console.error("Error fetching response:", err);
        setMessages((prev) => {
          const updated = [...prev];
          const idx = updated.findIndex((msg) => msg.id === aiMessage.id);
          if (idx !== -1) {
            updated[idx] = {
              ...updated[idx],
              content: "Server Error: Madhav could not respond right now.",
              error: true,
            };
          }
          return updated;
      });
    } finally{
      setIsTyping(false);
    }
  }


  const handleRetry = async (failedMsgId) => {
    const failedMsgIndex = messages.findIndex((msg) => msg.id === failedMsgId);
    if (failedMsgIndex === -1) return;
    const lastUserMsg = [...messages].reverse().find((msg) => msg.role === 'user');
    if (!lastUserMsg) return;

    setIsTyping(true);

    try {
      const res = await fetch(`${backendUrl}/query/stream`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: lastUserMsg.content,
          history: messages.slice(1).filter((msg) => msg.id < failedMsgId).slice(-4),
        }),
      });

      if (!res.ok) throw new Error('Network response was not ok');
      if (!res.body) throw new Error('ReadableStream not supported');

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let partialText = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        partialText += decoder.decode(value, { stream: true });

        setMessages((prev) => {
          const updated = [...prev];
          const idx = updated.findIndex((m) => m.id === failedMsgId);
          if (idx !== -1) {
            updated[idx] = {
              ...updated[idx],
              content: partialText,
              error: false,
            };
          }
          return updated;
        });
      }
    } catch (err) {
      console.error('Retry failed:', err);
    } finally {
      setIsTyping(false);
    }
  };


  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0c29] p-4 font-sans">
      {/* Cosmic Background Pattern with Stars */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;600&family=Inter:wght@300;400;500;600&display=swap');
        
        .cosmic-bg {
          background-image: 
            radial-gradient(2px 2px at 20% 30%, rgba(218, 165, 32, 0.3), transparent),
            radial-gradient(2px 2px at 60% 70%, rgba(255, 215, 0, 0.2), transparent),
            radial-gradient(1px 1px at 50% 50%, rgba(218, 165, 32, 0.25), transparent),
            radial-gradient(1px 1px at 80% 10%, rgba(255, 215, 0, 0.3), transparent),
            radial-gradient(2px 2px at 90% 60%, rgba(218, 165, 32, 0.2), transparent),
            radial-gradient(1px 1px at 33% 80%, rgba(255, 215, 0, 0.25), transparent),
            radial-gradient(1px 1px at 15% 90%, rgba(218, 165, 32, 0.2), transparent);
          background-size: 200% 200%;
          animation: twinkle 8s ease-in-out infinite;
        }
        
        @keyframes twinkle {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }
        
        .mandala-overlay {
          background-image: 
            radial-gradient(circle at 50% 50%, transparent 40%, rgba(218, 165, 32, 0.05) 40%, rgba(218, 165, 32, 0.05) 41%, transparent 41%),
            radial-gradient(circle at 50% 50%, transparent 20%, rgba(255, 215, 0, 0.03) 20%, rgba(255, 215, 0, 0.03) 22%, transparent 22%),
            repeating-conic-gradient(from 0deg at 50% 50%, transparent 0deg, rgba(218, 165, 32, 0.02) 15deg, transparent 30deg);
          background-size: 600px 600px, 300px 300px, 150px 150px;
          background-position: center;
        }
        
        .lotus-divider {
          position: relative;
        }
        
        .lotus-divider::after {
          content: '🪷';
          position: absolute;
          left: 50%;
          top: 50%;
          transform: translate(-50%, -50%);
          font-size: 12px;
          opacity: 0.4;
        }
        
        .message-fade-in {
          animation: fadeInUp 0.5s ease-out;
        }
        
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .chakra-spin {
          animation: rotate 3s linear infinite;
        }
        
        @keyframes rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        .tilak-dot {
          width: 8px;
          height: 8px;
          background: linear-gradient(135deg, #FFD700 0%, #DAA520 100%);
          border-radius: 50%;
          display: inline-block;
          margin: 0 2px;
          box-shadow: 0 0 8px rgba(255, 215, 0, 0.5);
        }
        
        .divine-glow {
          box-shadow: 
            0 4px 24px rgba(218, 165, 32, 0.4),
            0 0 60px rgba(255, 215, 0, 0.2),
            inset 0 1px 2px rgba(255, 215, 0, 0.1);
        }
        
        .sacred-border {
          background: linear-gradient(135deg, #DAA520 0%, #FFD700 50%, #DAA520 100%);
          padding: 2px;
          border-radius: 24px;
        }
        
        .message-bubble-assistant {
          background: linear-gradient(135deg, #1a1f4d 0%, #252b5c 70%, #2a3066 100%);
          border: 1px solid rgba(218, 165, 32, 0.2);
        }
        
        .message-bubble-user {
          background: linear-gradient(135deg, #1e2347 0%, #272d57 100%);
          border: 1px solid rgba(255, 215, 0, 0.15);
        }
        
        .scrollbar-divine::-webkit-scrollbar {
          width: 8px;
        }
        
        .scrollbar-divine::-webkit-scrollbar-track {
          background: rgba(218, 165, 32, 0.1);
          border-radius: 10px;
        }
        
        .scrollbar-divine::-webkit-scrollbar-thumb {
          background: linear-gradient(180deg, #DAA520 0%, #FFD700 50%, #DAA520 100%);
          border-radius: 10px;
          box-shadow: 0 0 10px rgba(218, 165, 32, 0.5);
        }
        
        .scrollbar-divine::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(180deg, #FFD700 0%, #FFA500 50%, #FFD700 100%);
        }
        
        .golden-text-glow {
          text-shadow: 0 0 20px rgba(218, 165, 32, 0.6);
        }
        
        .cosmic-shimmer {
          animation: shimmer 3s ease-in-out infinite;
        }
        
        @keyframes shimmer {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }
      `}</style>

      <div className="max-w-4xl mx-auto h-[95vh] flex flex-col cosmic-bg">
        <div className="text-center py-6 mb-4">
          <h1 
            className="text-4xl font-bold mb-2 bg-gradient-to-r from-yellow-400 via-amber-400 to-yellow-500 bg-clip-text text-transparent golden-text-glow samarkan"
          >
            ✨ MADHAV ✨
          </h1>
          <p className="text-amber-300 text-sm flex items-center justify-center gap-2">
            <span className="tilak-dot"></span>
            <span>Message of Almighty's Divine Hymns And Values</span>
            <span className="tilak-dot"></span>
          </p>
        </div>

        {/* Chat Container */}
        <div className="flex-1 bg-[#0d1033]/60 backdrop-blur-sm rounded-3xl shadow-2xl overflow-hidden flex flex-col border-2 border-amber-500/20 mandala-overlay">
          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto px-6 py-8 space-y-6 scrollbar-divine">
            {messages.map((message, index) => (
              <div
                key={message?.id}
                className={`flex gap-4 message-fade-in ${
                  message.role === 'user' ? 'flex-row-reverse' : 'flex-row'
                }`}
              >
                {/* Avatar */}

                {message.role === 'assistant' && (
                  <div className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-white text-xl shadow-lg shadow-amber-500/50">
                    {isTyping && message.id === messages[messages.length - 1].id ? (
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-500 via-yellow-500 to-amber-600 flex items-center justify-center chakra-spin">
                        <img src="/chakra.png" alt="chakra" className="w-7 h-7" />
                      </div>
                    ) : (
                      <img src="/madhav.png" alt="madhav" />
                    )}
                  </div>
                )}

                
                {message.role === 'user' && (
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 via-indigo-600 to-purple-600 flex items-center justify-center text-white text-lg shadow-lg shadow-indigo-500/50">
                    <img src="/bhakt.png" alt=""  className='rounded-full'/>
                  </div>
                )}

                {/* Message Bubble */}
                <div className={`flex-1 max-w-[75%] ${message.role === 'user' ? 'items-end' : 'items-start'}`}>
                  <div
                    className={`relative p-5 rounded-2xl shadow-md ${
                      message.role === 'assistant'
                        ? 'message-bubble-assistant rounded-tl-sm shadow-amber-500/10'
                        : 'message-bubble-user rounded-tr-sm shadow-indigo-500/10'
                    }`}
                  >
                    {/* Mandala Overlay for Assistant */}
                    {message.role === 'assistant' && (
                      <div className="absolute inset-0 opacity-10 pointer-events-none rounded-2xl">
                        <svg className="w-full h-full" viewBox="0 0 200 200">
                          <circle cx="100" cy="100" r="80" fill="none" stroke="#DAA520" strokeWidth="1" />
                          <circle cx="100" cy="100" r="60" fill="none" stroke="#FFD700" strokeWidth="1" />
                          <circle cx="100" cy="100" r="40" fill="none" stroke="#DAA520" strokeWidth="1" />
                          <circle cx="100" cy="100" r="20" fill="none" stroke="#FFD700" strokeWidth="1" />
                          <path d="M 100 20 L 100 180 M 20 100 L 180 100" stroke="#DAA520" strokeWidth="0.5" opacity="0.5"/>
                        </svg>
                      </div>
                    )}

                    <div className="relative z-10">
                      <ReactMarkdown
                        components={{
                          p: ({node, ...props}) => (
                            <p
                              {...props}
                              className="text-gray-100 leading-relaxed whitespace-pre-wrap"
                              style={{ fontFamily: "'Inter', sans-serif" }}
                            />
                          ),
                          strong: ({node, ...props}) => (
                            <strong className="font-semibold text-gray-100" {...props} />
                          ),
                          em: ({node, ...props}) => (
                            <em className="italic text-gray-100" {...props} />
                          )
                        }}
                      >
                        {
                          message.content.replace(/\\n/g, '\n')
                        }
                      </ReactMarkdown>
                      {message.error && (
                        <div className="mt-3 flex justify-end">
                          <button
                            onClick={() => handleRetry(message.id)}
                            className="px-3 py-1 text-xs bg-gradient-to-r from-amber-500/30 to-yellow-500/30 
                                      hover:from-amber-500/50 hover:to-yellow-500/50 
                                      text-amber-200 rounded-full border border-amber-400/30 
                                      transition-all duration-200 hover:shadow-md hover:shadow-amber-500/20"
                          >
                            🔄 Retry
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className={`text-xs text-amber-400/60 mt-1 px-2 ${message.role === 'user' ? 'text-right' : 'text-left'}`}>
                    {message.timestamp.toLocaleTimeString('en-IN', { 
                      hour: '2-digit', 
                      minute: '2-digit' 
                    })}
                  </div>
                </div>
              </div>
            ))}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-4 bg-gradient-to-t from-[#0a0c29]/90 to-transparent backdrop-blur-sm border-t border-amber-500/10">
            <div className="sacred-border divine-glow">
              <div className="bg-[#151933] rounded-[22px] flex items-end gap-3 p-3">
                <TextareaAutosize
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Apni Duvidha Likhe..."
                  minRows={1}
                  maxRows={5}
                  className="flex-1 bg-transparent outline-none resize-none text-gray-100 placeholder-amber-400/50 px-3 py-2 overflow-y-auto"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                />
                {/* Send Button */}
                <button
                  onClick={handleSend}
                  disabled={!inputText.trim()}
                  className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-amber-500 via-yellow-500 to-amber-600 hover:from-amber-600 hover:via-yellow-600 hover:to-amber-700 disabled:from-gray-600 disabled:to-gray-700 text-white flex items-center justify-center shadow-lg shadow-amber-500/30 transition-all duration-200 hover:scale-105 hover:shadow-amber-500/50 disabled:scale-100 disabled:cursor-not-allowed disabled:shadow-none"
                >
                  <span className="text-xl">🙏</span>
                </button>
              </div>
            </div>

            {/* Quick Prompts */}
            <div className="flex gap-2 mt-3 overflow-x-auto pb-2">
              {['Please Guide me to', 'How To Get Rid Of Guilt', 'How To Find Peace', 'What is Yog and Kshem'].map((prompt, idx) => (
                <button
                  key={idx}
                  onClick={() => setInputText(prompt)}
                  className="px-4 py-2 bg-gradient-to-r from-amber-500/20 to-yellow-500/20 hover:from-amber-500/30 hover:to-yellow-500/30 rounded-full text-sm text-amber-300 whitespace-nowrap transition-all duration-200 border border-amber-500/30 hover:border-amber-400/50 hover:shadow-md hover:shadow-amber-500/20"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-4 text-xs text-amber-400/50">
          <p>Powered by Divine Intelligence • May wisdom guide your journey</p>
        </div>
      </div>
    </div>
  );
};

export default Chat;