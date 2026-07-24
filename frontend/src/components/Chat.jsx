// import React, { useState, useRef, useEffect } from 'react';
// import ReactMarkdown from 'react-markdown';
// import TextareaAutosize from 'react-textarea-autosize';

// const backendUrl = import.meta.env.VITE_BACKEND_URL;

// const Chat = () => {
//   const [messages, setMessages] = useState([
//     {
//       id: 1,
//       role: 'assistant',
//       content: 'Hey Parth, Poocho, Kya Jaanna Chahte Ho?',
//       timestamp: new Date(),
//       sources: []
//     }
//   ]);
//   const [inputText, setInputText] = useState('');
//   const [isTyping, setIsTyping] = useState(false);
//   const messagesEndRef = useRef(null);

//   useEffect(() => {
//       fetch(`${backendUrl}/`).catch((err) =>
//         console.error(err)
//       );
//     }, []);

//   const scrollToBottom = () => {
//     messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
//   };

//   useEffect(() => {
//     scrollToBottom();
//   }, [messages]);

//   const handleSend = async () => {
//   if (!inputText.trim()) return;

//   const userMessage = {
//     id: messages.length + 1,
//     role: 'user',
//     content: inputText,
//     timestamp: new Date(),
//   };

//   setMessages(prev => [...prev, userMessage]);
//   setInputText('');
//   setIsTyping(true);

//   const aiMessage = {
//     id: messages.length + 2,
//     role: 'assistant',
//     content: "",
//     timestamp: new Date(),
//   };

//   setMessages(prev => [...prev, aiMessage]);

//   try {
//     const res = await fetch(`${backendUrl}/query/stream`, {
//       method: 'POST',
//       headers: {
//         'Content-Type': 'application/json',
//         'Accept': 'text/event-stream',
//       },
//       body: JSON.stringify({
//         query: userMessage.content,
//         history: messages.slice(1).slice(-4),
//       }),
//     });

//     if (!res.ok) {
//       throw new Error("Network response wasn't ok");
//     }

//     if (!res.body) {
//       throw new Error("ReadableStream not supported");
//     }

//     const reader = res.body.getReader();
//     const decoder = new TextDecoder();
//     let buffer = "";
//     let partialText = "";

//     while (true) {
//       const { done, value } = await reader.read();
//       if (done) break;

//       buffer += decoder.decode(value, { stream: true });

//       const events = buffer.split("\n\n");
//       buffer = events.pop() || "";

//       for (const event of events) {
//         const lines = event.split("\n");
//         for (const line of lines) {
//           if (!line.startsWith("data: ")) continue;

//           const jsonStr = line.slice(6);

//           try {
//             const payload = JSON.parse(jsonStr);

//             if (payload.type === "chunk") {
//               partialText += payload.text || "";

//               setMessages(prev => {
//                 const updated = [...prev];
//                 const idx = updated.findIndex(msg => msg.id === aiMessage.id);
//                 if (idx !== -1) {
//                   updated[idx] = {
//                     ...updated[idx],
//                     content: partialText,
//                     error: false,
//                   };
//                 }
//                 return updated;
//               });
//             }

//             if (payload.type === "error") {
//               setMessages(prev => {
//                 const updated = [...prev];
//                 const idx = updated.findIndex(msg => msg.id === aiMessage.id);
//                 if (idx !== -1) {
//                   updated[idx] = {
//                     ...updated[idx],
//                     content: payload.text || "Server Error: Madhav could not respond right now.",
//                     error: true,
//                   };
//                 }
//                 return updated;
//               });
//             }

//             if (payload.type === "done") {
//               setIsTyping(false);
//             }
//           } catch (err) {
//             console.error("Failed to parse SSE payload:", err, jsonStr);
//           }
//         }
//       }
//     }
//   } catch (err) {
//     console.error("Error fetching response:", err);
//     setMessages(prev => {
//       const updated = [...prev];
//       const idx = updated.findIndex(msg => msg.id === aiMessage.id);
//       if (idx !== -1) {
//         updated[idx] = {
//           ...updated[idx],
//           content: "Server Error: Madhav could not respond right now.",
//           error: true,
//         };
//       }
//       return updated;
//     });
//   } finally {
//     setIsTyping(false);
//   }
// };

//   const handleRetry = async (failedMsgId) => {
//     const failedMsgIndex = messages.findIndex((msg) => msg.id === failedMsgId);
//     if (failedMsgIndex === -1) return;
//     const lastUserMsg = [...messages].reverse().find((msg) => msg.role === 'user');
//     if (!lastUserMsg) return;

//     setIsTyping(true);

//     try {
//       const res = await fetch(`${backendUrl}/query/stream`, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({
//           query: lastUserMsg.content,
//           history: messages.slice(1).filter((msg) => msg.id < failedMsgId).slice(-4),
//         }),
//       });

//       if (!res.ok) throw new Error('Network response was not ok');
//       if (!res.body) throw new Error('ReadableStream not supported');

//       const reader = res.body.getReader();
//       const decoder = new TextDecoder();
//       let partialText = '';

//       while (true) {
//         const { done, value } = await reader.read();
//         if (done) break;

//         partialText += decoder.decode(value, { stream: true });

//         setMessages((prev) => {
//           const updated = [...prev];
//           const idx = updated.findIndex((m) => m.id === failedMsgId);
//           if (idx !== -1) {
//             updated[idx] = {
//               ...updated[idx],
//               content: partialText,
//               error: false,
//             };
//           }
//           return updated;
//         });
//       }
//     } catch (err) {
//       console.error('Retry failed:', err);
//     } finally {
//       setIsTyping(false);
//     }
//   };


//   const handleKeyPress = (e) => {
//     if (e.key === 'Enter' && !e.shiftKey) {
//       e.preventDefault();
//       handleSend();
//     }
//   };

//   return (
//     <div className="min-h-screen bg-[#02040f] p-4 md:p-6 font-sans relative overflow-hidden flex justify-center items-center">
//       {/* Calming Divine Animations & Styles */}
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600&family=Outfit:wght@300;400;500&display=swap');
        
//         /* Slow, meditative breathing background representing the cosmos */
//         .meditative-bg {
//           position: absolute;
//           top: 0; left: 0; right: 0; bottom: 0;
//           background: 
//             radial-gradient(circle at 20% 30%, rgba(13, 148, 136, 0.08) 0%, transparent 50%), /* Peacock cyan hint */
//             radial-gradient(circle at 80% 70%, rgba(217, 119, 6, 0.08) 0%, transparent 50%),  /* Pitambar amber hint */
//             radial-gradient(circle at 50% 50%, rgba(30, 58, 138, 0.12) 0%, transparent 60%);  /* Vishnu blue */
//           animation: cosmicBreath 12s ease-in-out infinite alternate;
//           z-index: 0;
//           pointer-events: none;
//         }
        
//         @keyframes cosmicBreath {
//           0% { transform: scale(1); opacity: 0.8; }
//           100% { transform: scale(1.05); opacity: 1; }
//         }

//         .chat-container-glass {
//           background: rgba(10, 15, 36, 0.5);
//           backdrop-filter: blur(16px);
//           -webkit-backdrop-filter: blur(16px);
//           border: 1px solid rgba(251, 191, 36, 0.1);
//           box-shadow: 0 30px 60px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.05);
//         }

//         .message-bubble-assistant {
//           background: linear-gradient(145deg, rgba(30, 41, 59, 0.7) 0%, rgba(15, 23, 42, 0.8) 100%);
//           border: 1px solid rgba(251, 191, 36, 0.15);
//           box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2), inset 0 1px 1px rgba(255, 255, 255, 0.05);
//         }
        
//         .message-bubble-user {
//           background: linear-gradient(145deg, rgba(13, 148, 136, 0.15) 0%, rgba(15, 23, 42, 0.6) 100%);
//           border: 1px solid rgba(20, 184, 166, 0.1);
//         }

//         .glowing-text {
//           text-shadow: 0 0 20px rgba(251, 191, 36, 0.4);
//         }

//         .scrollbar-divine::-webkit-scrollbar {
//           width: 5px;
//         }
//         .scrollbar-divine::-webkit-scrollbar-track {
//           background: transparent;
//         }
//         .scrollbar-divine::-webkit-scrollbar-thumb {
//           background: rgba(251, 191, 36, 0.2);
//           border-radius: 10px;
//         }
//         .scrollbar-divine::-webkit-scrollbar-thumb:hover {
//           background: rgba(251, 191, 36, 0.4);
//         }

//         /* Subtle floating animation for avatars */
//         .avatar-float {
//           animation: gentleFloat 4s ease-in-out infinite;
//         }
//         @keyframes gentleFloat {
//           0%, 100% { transform: translateY(0); }
//           50% { transform: translateY(-3px); }
//         }

//         /* Fluid text reveal */
//         .message-fade-in {
//           animation: fluidReveal 0.6s cubic-bezier(0.22, 1, 0.36, 1) forwards;
//           opacity: 0;
//           transform: translateY(15px) scale(0.98);
//         }
//         @keyframes fluidReveal {
//           to { opacity: 1; transform: translateY(0) scale(1); }
//         }

//         .chakra-spin {
//           animation: rotateSpin 4s linear infinite;
//         }
//         @keyframes rotateSpin {
//           from { transform: rotate(0deg); }
//           to { transform: rotate(360deg); }
//         }
//       `}</style>

//       {/* Background Layers */}
//       <div className="meditative-bg"></div>
//       <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20 pointer-events-none mix-blend-screen"></div>

//       <div className="w-full max-w-4xl h-[92vh] md:h-[90vh] flex flex-col relative z-10 chat-container-glass rounded-[2.5rem] overflow-hidden">
        
//         {/* Header Area */}
//         <div className="text-center pt-8 pb-4 relative z-20">
//           <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-1 bg-gradient-to-r from-transparent via-amber-500/50 to-transparent"></div>
          
//           <h1 className="text-3xl md:text-4xl font-serif text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-200 glowing-text tracking-widest font-medium">
//             M A D H A V
//           </h1>
//           <div className="flex items-center justify-center gap-3 mt-2 opacity-80">
//             <span className="w-8 h-[1px] bg-gradient-to-r from-transparent to-amber-400/50"></span>
//             <p className="text-amber-200/80 text-xs tracking-[0.2em] font-light uppercase">
//               The Divine Guide
//             </p>
//             <span className="w-8 h-[1px] bg-gradient-to-l from-transparent to-amber-400/50"></span>
//           </div>
//         </div>

//         {/* Chat Messages Area */}
//         <div className="flex-1 overflow-y-auto px-4 md:px-8 py-6 space-y-8 scrollbar-divine relative z-10">
//           {messages.map((message, index) => (
//             <div
//               key={message?.id}
//               className={`flex gap-4 md:gap-6 message-fade-in ${
//                 message.role === 'user' ? 'flex-row-reverse' : 'flex-row'
//               }`}
//             >
//               {/* Avatars */}
//               {message.role === 'assistant' && (
//                 <div className="flex-shrink-0 w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center relative avatar-float">
//                   <div className="absolute inset-0 rounded-full bg-amber-500/20 blur-md"></div>
//                   {isTyping && message.id === messages[messages.length - 1].id ? (
//                     <div className="w-full h-full rounded-full bg-gradient-to-br from-amber-900 via-amber-600 to-yellow-500 flex items-center justify-center chakra-spin p-2 border border-amber-400/30">
//                       <img src="/chakra.png" alt="Sudarshan" className="w-full h-full object-contain opacity-80" />
//                     </div>
//                   ) : (
//                     <img src="/madhav.png" alt="Madhav" className="w-full h-full rounded-full object-cover border border-amber-500/30 shadow-[0_0_15px_rgba(251,191,36,0.3)]" />
//                   )}
//                 </div>
//               )}

//               {message.role === 'user' && (
//                 <div className="flex-shrink-0 w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center relative">
//                   <div className="absolute inset-0 rounded-full bg-teal-500/10 blur-md"></div>
//                   <img src="/bhakt.png" alt="Bhakt" className="w-full h-full rounded-full object-cover border border-teal-500/20 shadow-sm" />
//                 </div>
//               )}

//               {/* Message Bubbles */}
//               <div className={`flex-1 max-w-[85%] md:max-w-[75%] ${message.role === 'user' ? 'items-end' : 'items-start'}`}>
//                 <div
//                   className={`relative px-6 py-5 rounded-3xl ${
//                     message.role === 'assistant'
//                       ? 'message-bubble-assistant rounded-tl-sm'
//                       : 'message-bubble-user rounded-tr-sm'
//                   }`}
//                 >
//                   <div className="relative z-10 text-[0.95rem] md:text-base">
//                     <ReactMarkdown
//                       components={{
//                         p: ({node, ...props}) => (
//                           <p
//                             {...props}
//                             className="text-gray-200/95 leading-loose whitespace-pre-wrap font-light tracking-wide"
//                             style={{ fontFamily: "'Outfit', sans-serif" }}
//                           />
//                         ),
//                         strong: ({node, ...props}) => (
//                           <strong className="font-medium text-amber-200" {...props} />
//                         ),
//                         em: ({node, ...props}) => (
//                           <em className="italic text-teal-200/80" {...props} />
//                         )
//                       }}
//                     >
//                       {message.content.replace(/\\n/g, '\n')}
//                     </ReactMarkdown>
                    
//                     {message.error && (
//                       <div className="mt-4 flex justify-end">
//                         <button
//                           onClick={() => handleRetry(message.id)}
//                           className="px-4 py-1.5 text-xs bg-amber-950/40 hover:bg-amber-900/60 
//                                      text-amber-200/90 rounded-full border border-amber-500/20 
//                                      transition-all duration-300 flex items-center gap-2"
//                         >
//                           <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
//                           Seek Again
//                         </button>
//                       </div>
//                     )}
//                   </div>
//                 </div>
//                 <div className={`text-[10px] text-gray-500 mt-2 px-2 tracking-wider ${message.role === 'user' ? 'text-right' : 'text-left'}`}>
//                   {message.timestamp.toLocaleTimeString('en-IN', { 
//                     hour: '2-digit', 
//                     minute: '2-digit' 
//                   })}
//                 </div>
//               </div>
//             </div>
//           ))}
//           <div ref={messagesEndRef} />
//         </div>

//         {/* Bottom Interaction Area */}
//         <div className="p-4 md:p-6 bg-gradient-to-t from-[#02040f] via-[#02040f]/90 to-transparent relative z-20">
          
//           {/* Quick Prompts (Like prayer beads) */}
//           <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-divine -mx-2 px-2">
//             {['Guide my path', 'How to find inner peace?', 'Overcoming attachment', 'Meaning of Dharma'].map((prompt, idx) => (
//               <button
//                 key={idx}
//                 onClick={() => setInputText(prompt)}
//                 className="px-5 py-2 bg-white/5 hover:bg-white/10 rounded-full text-xs md:text-sm text-gray-300 hover:text-amber-200 whitespace-nowrap transition-all duration-300 border border-white/5 hover:border-amber-500/30 backdrop-blur-sm"
//                 style={{ fontFamily: "'Outfit', sans-serif" }}
//               >
//                 {prompt}
//               </button>
//             ))}
//           </div>

//           {/* Input Field */}
//           <div className="relative group">
//             <div className="absolute -inset-0.5 bg-gradient-to-r from-teal-500/20 via-amber-500/20 to-teal-500/20 rounded-3xl blur opacity-30 group-focus-within:opacity-60 transition duration-1000 group-focus-within:duration-200"></div>
//             <div className="relative bg-[#0a0f25] border border-white/10 rounded-3xl flex items-end gap-3 p-2 md:p-3 shadow-2xl transition-all duration-300 focus-within:border-amber-500/30">
//               <TextareaAutosize
//                 value={inputText}
//                 onChange={(e) => setInputText(e.target.value)}
//                 onKeyPress={handleKeyPress}
//                 placeholder="Share your thoughts, Parth..."
//                 minRows={1}
//                 maxRows={4}
//                 className="flex-1 bg-transparent outline-none resize-none text-gray-200 placeholder-gray-600 px-4 py-3 overflow-y-auto text-sm md:text-base"
//                 style={{ fontFamily: "'Outfit', sans-serif" }}
//               />
//               <button
//                 onClick={handleSend}
//                 disabled={!inputText.trim() || isTyping}
//                 className="flex-shrink-0 w-10 h-10 md:w-12 md:h-12 mb-1 mr-1 rounded-full bg-gradient-to-br from-amber-600 to-amber-800 disabled:from-gray-800 disabled:to-gray-900 disabled:text-gray-600 text-amber-100 flex items-center justify-center transition-all duration-300 hover:scale-105 disabled:scale-100 disabled:cursor-not-allowed shadow-[0_0_15px_rgba(217,119,6,0.2)] disabled:shadow-none"
//               >
//                 <svg className="w-5 h-5 md:w-6 md:h-6 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
//                 </svg>
//               </button>
//             </div>
//           </div>
          
//         </div>
//       </div>
      
//       {/* Footer Text outside the glass container */}
//       <div className="absolute bottom-1 md:bottom-2 text-center w-full text-[10px] text-gray-500/50 tracking-widest uppercase z-0">
//         May wisdom guide your journey
//       </div>
//     </div>
//   );
// };

// export default Chat;

import React, { useState, useRef, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import TextareaAutosize from 'react-textarea-autosize';

const backendUrl = import.meta.env.VITE_BACKEND_URL;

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

  useEffect(() => {
    fetch(`${backendUrl}/`).catch((err) => console.error(err));
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!inputText.trim()) return;

    const userMessage = {
      id: messages.length + 1,
      role: 'user',
      content: inputText,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    const aiMessage = {
      id: messages.length + 2,
      role: 'assistant',
      content: '',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, aiMessage]);

    try {
      const res = await fetch(`${backendUrl}/query/stream`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'text/event-stream',
        },
        body: JSON.stringify({
          query: userMessage.content,
          history: messages.slice(1).slice(-4),
        }),
      });

      if (!res.ok) throw new Error("Network response wasn't ok");
      if (!res.body) throw new Error('ReadableStream not supported');

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      let partialText = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const events = buffer.split('\n\n');
        buffer = events.pop() || '';

        for (const event of events) {
          const lines = event.split('\n');
          for (const line of lines) {
            if (!line.startsWith('data: ')) continue;
            const jsonStr = line.slice(6);
            try {
              const payload = JSON.parse(jsonStr);
              if (payload.type === 'chunk') {
                partialText += payload.text || '';
                setMessages(prev => {
                  const updated = [...prev];
                  const idx = updated.findIndex(msg => msg.id === aiMessage.id);
                  if (idx !== -1) updated[idx] = { ...updated[idx], content: partialText, error: false };
                  return updated;
                });
              }
              if (payload.type === 'error') {
                setMessages(prev => {
                  const updated = [...prev];
                  const idx = updated.findIndex(msg => msg.id === aiMessage.id);
                  if (idx !== -1) updated[idx] = { ...updated[idx], content: payload.text || 'Server Error: Madhav could not respond right now.', error: true };
                  return updated;
                });
              }
              if (payload.type === 'done') setIsTyping(false);
            } catch (err) {
              console.error('Failed to parse SSE payload:', err, jsonStr);
            }
          }
        }
      }
    } catch (err) {
      console.error('Error fetching response:', err);
      setMessages(prev => {
        const updated = [...prev];
        const idx = updated.findIndex(msg => msg.id === aiMessage.id);
        if (idx !== -1) updated[idx] = { ...updated[idx], content: 'Server Error: Madhav could not respond right now.', error: true };
        return updated;
      });
    } finally {
      setIsTyping(false);
    }
  };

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
      let buffer = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const events = buffer.split('\n\n');
        buffer = events.pop() || '';

        for (const event of events) {
          const lines = event.split('\n');
          for (const line of lines) {
            if (!line.startsWith('data: ')) continue;
            const jsonStr = line.slice(6);
            try {
              const payload = JSON.parse(jsonStr);
              if (payload.type === 'chunk') partialText += payload.text || '';
              if (payload.type === 'done') setIsTyping(false);
            } catch (err) {
              console.error('Failed to parse SSE payload:', err, jsonStr);
            }
          }
        }

        setMessages((prev) => {
          const updated = [...prev];
          const idx = updated.findIndex((m) => m.id === failedMsgId);
          if (idx !== -1) updated[idx] = { ...updated[idx], content: partialText, error: false };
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
    <div className="min-h-screen bg-[#02040f] px-4 md:px-8 py-6 font-sans relative overflow-hidden flex justify-center">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600&family=Outfit:wght@300;400;500;600&display=swap');

        .meditative-bg {
          position: absolute;
          top: 0; left: 0; right: 0; bottom: 0;
          background:
            radial-gradient(circle at 20% 30%, rgba(13, 148, 136, 0.08) 0%, transparent 50%),
            radial-gradient(circle at 80% 70%, rgba(217, 119, 6, 0.08) 0%, transparent 50%),
            radial-gradient(circle at 50% 50%, rgba(30, 58, 138, 0.12) 0%, transparent 60%);
          animation: cosmicBreath 12s ease-in-out infinite alternate;
          z-index: 0;
          pointer-events: none;
        }

        @keyframes cosmicBreath {
          0% { transform: scale(1); opacity: 0.8; }
          100% { transform: scale(1.05); opacity: 1; }
        }

        .chat-container-glass {
          background: rgba(10, 15, 36, 0.52);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
          border: 1px solid rgba(251, 191, 36, 0.08);
          box-shadow: 0 24px 50px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.04);
        }

        .message-bubble-assistant {
          background: rgba(15, 23, 42, 0.9);
          border: 1px solid rgba(251, 191, 36, 0.12);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.28);
        }

        .message-bubble-user {
          background: rgba(8, 18, 28, 0.9);
          border: 1px solid rgba(20, 184, 166, 0.12);
        }

        .glowing-text { text-shadow: 0 0 20px rgba(251, 191, 36, 0.35); }

        .scrollbar-divine::-webkit-scrollbar { width: 5px; }
        .scrollbar-divine::-webkit-scrollbar-track { background: transparent; }
        .scrollbar-divine::-webkit-scrollbar-thumb {
          background: rgba(251, 191, 36, 0.18);
          border-radius: 10px;
        }
        .scrollbar-divine::-webkit-scrollbar-thumb:hover {
          background: rgba(251, 191, 36, 0.32);
        }

        .avatar-float { animation: gentleFloat 4s ease-in-out infinite; }
        @keyframes gentleFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-3px); }
        }

        .message-fade-in {
          animation: fluidReveal 0.55s cubic-bezier(0.22, 1, 0.36, 1) forwards;
          opacity: 0;
          transform: translateY(10px) scale(0.99);
        }
        @keyframes fluidReveal {
          to { opacity: 1; transform: translateY(0) scale(1); }
        }

        .chakra-spin { animation: rotateSpin 4s linear infinite; }
        @keyframes rotateSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>

      <div className="meditative-bg"></div>
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10 pointer-events-none mix-blend-screen"></div>

      <div className="w-full max-w-6xl min-h-[80vh] flex flex-col relative z-10 chat-container-glass rounded-2xl overflow-hidden">
        <div className="text-center pt-5 pb-3 relative z-20 border-b border-white/5">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-56 h-[1px] bg-gradient-to-r from-transparent via-amber-500/40 to-transparent"></div>
          <h1 className="text-3xl md:text-4xl font-serif text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-200 glowing-text tracking-[0.35em] font-medium">
            M A D H A V
          </h1>
          <div className="flex items-center justify-center gap-3 mt-2 opacity-80">
            <span className="w-8 h-[1px] bg-gradient-to-r from-transparent to-amber-400/50"></span>
            <p className="text-amber-200/80 text-[11px] tracking-[0.28em] font-light uppercase">
              The Divine Guide
            </p>
            <span className="w-8 h-[1px] bg-gradient-to-l from-transparent to-amber-400/50"></span>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 md:px-12 py-6 space-y-6 scrollbar-divine relative z-10">
          {messages.map((message) => (
            <div
              key={message?.id}
              className={`flex gap-4 md:gap-5 message-fade-in ${message.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
            >
              {message.role === 'assistant' && (
                <div className="flex-shrink-0 w-10 h-10 md:w-11 md:h-11 rounded-full flex items-center justify-center relative avatar-float">
                  <div className="absolute inset-0 rounded-full bg-amber-500/15 blur-sm"></div>
                  {isTyping && message.id === messages[messages.length - 1].id ? (
                    <div className="w-full h-full rounded-full bg-gradient-to-br from-amber-900 via-amber-600 to-yellow-500 flex items-center justify-center chakra-spin p-2 border border-amber-400/30">
                      <img src="/chakra.png" alt="Sudarshan" className="w-full h-full object-contain opacity-85" />
                    </div>
                  ) : (
                    <img src="/madhav.png" alt="Madhav" className="w-full h-full rounded-full object-cover border border-amber-500/25 shadow-[0_0_12px_rgba(251,191,36,0.18)]" />
                  )}
                </div>
              )}

              {message.role === 'user' && (
                <div className="flex-shrink-0 w-10 h-10 md:w-11 md:h-11 rounded-full flex items-center justify-center relative">
                  <div className="absolute inset-0 rounded-full bg-teal-500/10 blur-sm"></div>
                  <img src="/bhakt.png" alt="Bhakt" className="w-full h-full rounded-full object-cover border border-teal-500/20 shadow-sm" />
                </div>
              )}

              <div className={`flex-1 ${message.role === 'user' ? 'items-end' : 'items-start'} max-w-[95%] md:max-w-[78%]`}>
                <div className={`relative px-5 md:px-6 py-4 md:py-5 rounded-2xl ${message.role === 'assistant' ? 'message-bubble-assistant rounded-tl-sm' : 'message-bubble-user rounded-tr-sm'}`}>
                  <div className="relative z-10 text-[0.97rem] md:text-[1.02rem] leading-relaxed text-gray-100">
                    <div className="max-w-3xl">
                      <ReactMarkdown
                        components={{
                          p: ({ node, ...props }) => (
                            <p
                              {...props}
                              className="text-gray-200/95 leading-relaxed whitespace-pre-wrap font-normal"
                              style={{ fontFamily: "'Outfit', sans-serif" }}
                            />
                          ),
                          strong: ({ node, ...props }) => (
                            <strong className="font-semibold text-amber-200" {...props} />
                          ),
                          em: ({ node, ...props }) => (
                            <em className="italic text-teal-200/80" {...props} />
                          ),
                          ul: ({ node, ...props }) => (
                            <ul {...props} className="list-disc pl-5 space-y-2 text-gray-200/95" />
                          ),
                          ol: ({ node, ...props }) => (
                            <ol {...props} className="list-decimal pl-5 space-y-2 text-gray-200/95" />
                          ),
                          li: ({ node, ...props }) => (
                            <li {...props} className="leading-relaxed" />
                          ),
                          code: ({ node, inline, ...props }) => (
                            <code
                              {...props}
                              className={`${inline ? 'px-1.5 py-0.5 rounded bg-white/8 text-amber-100' : 'block p-4 rounded-xl bg-black/25 text-gray-100 overflow-x-auto'} font-mono text-[0.9em]`}
                            />
                          ),
                        }}
                      >
                        {message.content.replace(/\\n/g, '\n')}
                      </ReactMarkdown>
                    </div>

                    {message.error && (
                      <div className="mt-4 flex justify-end">
                        <button
                          onClick={() => handleRetry(message.id)}
                          className="px-4 py-1.5 text-xs bg-amber-950/40 hover:bg-amber-900/60 text-amber-200/90 rounded-full border border-amber-500/20 transition-all duration-300 flex items-center gap-2"
                        >
                          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
                          Seek Again
                        </button>
                      </div>
                    )}
                  </div>
                </div>
                <div className={`text-[10px] text-gray-500 mt-2 px-2 tracking-wider ${message.role === 'user' ? 'text-right' : 'text-left'}`}>
                  {message.timestamp.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        <div className="px-4 md:px-6 pb-4 pt-3 bg-[#02040f]/95 relative z-20 border-t border-white/5">
          <div className="flex gap-3 overflow-x-auto pb-3 scrollbar-divine -mx-2 px-2">
            {['Guide my path', 'How to find inner peace?', 'Overcoming attachment', 'Meaning of Dharma'].map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => setInputText(prompt)}
                className="px-4 py-1.5 bg-white/5 hover:bg-white/10 rounded-full text-xs md:text-sm text-gray-300 hover:text-amber-200 whitespace-nowrap transition-all duration-300 border border-white/10 hover:border-amber-500/40 backdrop-blur-sm"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                {prompt}
              </button>
            ))}
          </div>

          <div className="relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-teal-500/15 via-amber-500/15 to-teal-500/15 rounded-2xl blur-sm opacity-25 group-focus-within:opacity-50 transition duration-700"></div>
            <div className="relative bg-[#0a0f25] border border-white/10 rounded-2xl flex items-end gap-3 p-2 md:p-3 shadow-2xl transition-all duration-300 focus-within:border-amber-500/30">
              <TextareaAutosize
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder="Share your thoughts, Parth..."
                minRows={2}
                maxRows={5}
                className="flex-1 bg-transparent outline-none resize-none text-gray-200 placeholder-gray-600 px-4 py-3 overflow-y-auto text-sm md:text-base"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              />
              <button
                onClick={handleSend}
                disabled={!inputText.trim() || isTyping}
                className="flex-shrink-0 w-10 h-10 md:w-12 md:h-12 mb-1 mr-1 rounded-full bg-gradient-to-br from-amber-600 to-amber-800 disabled:from-gray-800 disabled:to-gray-900 disabled:text-gray-600 text-amber-100 flex items-center justify-center transition-all duration-300 hover:scale-105 disabled:scale-100 disabled:cursor-not-allowed shadow-[0_0_15px_rgba(217,119,6,0.2)] disabled:shadow-none"
              >
                <svg className="w-5 h-5 md:w-6 md:h-6 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-1 md:bottom-2 text-center w-full text-[10px] text-gray-500/50 tracking-widest uppercase z-0">
        May wisdom guide your journey
      </div>
    </div>
  );
};

export default Chat;
