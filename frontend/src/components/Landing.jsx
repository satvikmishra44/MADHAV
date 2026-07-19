// // import React, { useState, useEffect } from 'react';
// // import { useNavigate } from 'react-router-dom';
// // import CurvedLoop from './CurvedLoop';

// // function Landing() {
// //   const navigate = useNavigate();
// //   const [isFixed, setIsFixed] = useState(true);
// //   const [opacity, setOpacity] = useState(1);

// //   useEffect(() => {
// //     const handleScroll = () => {
// //       const scrollY = window.scrollY;
// //       const viewportHeight = window.innerHeight;

// //       if (scrollY <= viewportHeight) {
// //         setIsFixed(true);
// //         const fadeStart = viewportHeight * 0.6;
// //         const fadeEnd = viewportHeight * 1.0;
// //         const newOpacity =
// //           scrollY < fadeStart
// //             ? 1
// //             : Math.max(0, 1 - (scrollY - fadeStart) / (fadeEnd - fadeStart));
// //         setOpacity(newOpacity);
// //       } else {
// //         setIsFixed(false);
// //         setOpacity(0);
// //       }
// //     };

// //     window.addEventListener('scroll', handleScroll);
// //     return () => window.removeEventListener('scroll', handleScroll);
// //   }, []);

// //   return (
// //     <div>
// //       {/* Hero Section */}
// //       <div className='bg-[#0a0c29] w-screen overflow-x-hidden relative flex items-center justify-center'>
// //         <div className='relative object-cover min-h-screen flex justify-center items-center z-10'>
// //           <img src="./swaroop.png" alt="Virat Swaroop" />
// //         </div>
// //         <div
// //           className={`${
// //             isFixed ? 'fixed' : 'absolute'
// //           } bottom-0 w-full bg-linear-to-t from-[#0a0c29]/80 via-[#0a0c29]/40 to-transparent py-10 z-20 flex flex-col items-center text-center pointer-events-none transition-all duration-500`}
// //           style={{
// //             top: isFixed ? 'auto' : '100vh',
// //             opacity: opacity,
// //           }}
// //         >
// //           <h1 className="font-bold text-white samarkan heading drop-shadow-[0_2px_10px_rgba(0,0,0,0.7)]">
// //             M.A.D.H.A.V.
// //           </h1>
// //           <h2 className="text-xl md:text-2xl text-gray-200 mt-2 drop-shadow-[0_1px_6px_rgba(0,0,0,0.6)] tracking-wide">
// //             Message of the Almighty's Divine Hymns And Values
// //           </h2>
// //         </div>
// //       </div>

// //       <div className='bg-[#0a0c29] w-screen flex flex-col items-center'>
// //         <div className='w-full absolute z-0 top-0'>
// //           <CurvedLoop 
// //             marqueeText='यदा यदा हि धर्मस्य ग्लानिर्भवति भारत । अभ्युत्थानमधर्मस्य तदात्मानं सृजाम्यहम्‌ ॥ 4.7॥ परित्राणाय साधूनां विनाशाय च दुष्कृताम्‌ । धर्मसंस्थापनार्थाय सम्भवामि युगे युगे ॥ 4.8 ॥' 
// //             speed={1.5} 
// //             curveAmount={-300} 
// //             direction='right' 
// //             interactive={true}
// //           />
// //         </div>
// //       </div>
      
// //       {/* Non Hero Section */}
// //       <div className='bg-[#0a0c29] w-screen flex flex-col md:flex-row items-center py-44'>
// //         <div className='text-center w-full subheading text-white text-xl font-bold md:text-2xl'>
// //           Explore The Wisdom With The Sanctity Of Lord. <br /> 
// //           Hey Parth, Karm Karo, Fal Ke Liye Main Baitha Hoon
// //           <br />
// //           <button 
// //             onClick={() => navigate('/chat')} 
// //             className="inline-block cursor-pointer items-center justify-center rounded-xl border-[1.58px] border-zinc-600 bg-zinc-950 px-5 py-3 font-medium text-slate-200 shadow-md transition-all duration-300 hover:transform:translateY(-.335rem) hover:shadow-xl mt-6"
// //           >
// //             Talk To Madhav
// //           </button>
// //         </div>
// //         <div className='flex justify-center items-center w-full z-10'>
// //           <img src="/vishnu.png" alt="Vishnu Image" className='w-full md:w-[50vw] mt-10' />
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// // export default Landing;

// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import CurvedLoop from './CurvedLoop';

// function Landing() {
//   const navigate = useNavigate();
//   const [isFixed, setIsFixed] = useState(true);
//   const [opacity, setOpacity] = useState(1);

//   useEffect(() => {
//     const handleScroll = () => {
//       const scrollY = window.scrollY;
//       const viewportHeight = window.innerHeight;

//       if (scrollY <= viewportHeight) {
//         setIsFixed(true);
//         const fadeStart = viewportHeight * 0.6;
//         const fadeEnd = viewportHeight * 1.0;
//         const newOpacity =
//           scrollY < fadeStart
//             ? 1
//             : Math.max(0, 1 - (scrollY - fadeStart) / (fadeEnd - fadeStart));
//         setOpacity(newOpacity);
//       } else {
//         setIsFixed(false);
//         setOpacity(0);
//       }
//     };

//     window.addEventListener('scroll', handleScroll);
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   return (
//     <div>
//       {/* Custom Keyframes for Divine Animations */}
//       <style>
//         {`
//           @keyframes float {
//             0% { transform: translateY(0px); }
//             50% { transform: translateY(-20px); }
//             100% { transform: translateY(0px); }
//           }
//           .animate-float {
//             animation: float 6s ease-in-out infinite;
//           }
//         `}
//       </style>

//       {/* Hero Section - STRICTLY UNTOUCHED */}
//       <div className='bg-[#0a0c29] w-screen overflow-x-hidden relative flex items-center justify-center'>
//         <div className='relative object-cover min-h-screen flex justify-center items-center z-10'>
//           <img src="./swaroop.png" alt="Virat Swaroop" />
//         </div>
//         <div
//           className={`${
//             isFixed ? 'fixed' : 'absolute'
//           } bottom-0 w-full bg-linear-to-t from-[#0a0c29]/80 via-[#0a0c29]/40 to-transparent py-10 z-20 flex flex-col items-center text-center pointer-events-none transition-all duration-500`}
//           style={{
//             top: isFixed ? 'auto' : '100vh',
//             opacity: opacity,
//           }}
//         >
//           <h1 className="font-bold text-white samarkan heading drop-shadow-[0_2px_10px_rgba(0,0,0,0.7)]">
//             M.A.D.H.A.V.
//           </h1>
//           <h2 className="text-xl md:text-2xl text-gray-200 mt-2 drop-shadow-[0_1px_6px_rgba(0,0,0,0.6)] tracking-wide">
//             Message of the Almighty's Divine Hymns And Values
//           </h2>
//         </div>
//       </div>

//       <div className='bg-[#0a0c29] w-screen flex flex-col items-center'>
//         <div className='w-full absolute z-0 top-0'>
//           <CurvedLoop 
//             marqueeText='यदा यदा हि धर्मस्य ग्लानिर्भवति भारत । अभ्युत्थानमधर्मस्य तदात्मानं सृजाम्यहम्‌ ॥ 4.7॥ परित्राणाय साधूनां विनाशाय च दुष्कृताम्‌ । धर्मसंस्थापनार्थाय सम्भवामि युगे युगे ॥ 4.8 ॥' 
//             speed={1.5} 
//             curveAmount={-300} 
//             direction='right' 
//             interactive={true}
//           />
//         </div>
//       </div>
      
//       {/* Enhanced Devotional Non-Hero Section */}
//       <div className='bg-[#0a0c29] w-screen relative overflow-hidden'>
        
//         {/* Divine Cosmic Background Glows */}
//         <div className="absolute top-1/4 left-0 w-96 h-96 bg-blue-700/10 rounded-full blur-[120px] pointer-events-none"></div>
//         <div className="absolute bottom-0 right-0 w-96 h-96 bg-amber-600/10 rounded-full blur-[120px] pointer-events-none"></div>
        
//         {/* Decorative Golden Divider */}
//         <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-amber-500/50 to-transparent"></div>

//         <div className='flex flex-col md:flex-row items-center justify-between px-6 md:px-20 py-24 md:py-32 relative z-10'>
          
//           {/* Left Text & CTA Container */}
//           <div className='flex flex-col items-center md:items-start text-center md:text-left w-full md:w-1/2 space-y-8 z-20'>
            
//             <div className="inline-block px-5 py-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 backdrop-blur-md shadow-[0_0_15px_rgba(245,158,11,0.2)]">
//               <span className="text-amber-300 text-sm font-semibold tracking-widest uppercase flex items-center gap-2">
//                 <span className="text-lg">🦚</span> The Eternal Guide
//               </span>
//             </div>

//             <h3 className='subheading text-4xl md:text-5xl lg:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-200 drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)] leading-tight'>
//               Explore The Wisdom <br className="hidden md:block"/> With The Sanctity Of Lord.
//             </h3>

//             <div className="relative pl-6 py-2 border-l-4 border-amber-500 max-w-lg">
//               <div className="absolute -left-2 top-0 text-amber-500/30 text-5xl font-serif">"</div>
//               <p className="text-gray-200 text-xl md:text-2xl font-light italic tracking-wide">
//                 Hey Parth, Karm Karo, <br/>
//                 <span className="text-amber-400 font-medium">Fal Ke Liye Main Baitha Hoon.</span>
//               </p>
//             </div>

//             <button 
//               onClick={() => navigate('/chat')} 
//               className="relative group overflow-hidden rounded-full px-8 py-4 mt-6 font-bold text-slate-900 bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-400 shadow-[0_0_20px_rgba(251,191,36,0.4)] transition-all duration-500 hover:scale-105 hover:shadow-[0_0_40px_rgba(251,191,36,0.8)]"
//             >
//               <span className="relative z-10 flex items-center gap-3 text-lg">
//                 Talk To Madhav
//                 <svg className="w-6 h-6 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
//                 </svg>
//               </span>
//               {/* Luminous sweep effect */}
//               <div className="absolute inset-0 bg-white/40 group-hover:translate-x-full transition-transform duration-700 ease-in-out -skew-x-12 -ml-8"></div>
//             </button>
//           </div>

//           {/* Right Image Container */}
//           <div className='flex justify-center items-center w-full md:w-1/2 mt-20 md:mt-0 relative'>
//             {/* Pulsating Divine Aura Behind Vishnu */}
//             <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/40 via-cyan-400/20 to-amber-500/30 rounded-full blur-[80px] animate-pulse"></div>
            
//             <img 
//               src="/vishnu.png" 
//               alt="Vishnu Image" 
//               className='w-[85%] md:w-[45vw] max-w-2xl relative z-10 drop-shadow-[0_0_40px_rgba(125,211,252,0.5)] animate-float' 
//             />
//           </div>
//         </div>

//         {/* Pillars of Sanatan Section */}
//         <div className="relative z-10 px-6 md:px-20 pb-32">
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
//             {/* Feature 1 */}
//             <div className="bg-white/5 border border-white/10 p-8 rounded-3xl backdrop-blur-md hover:bg-white/10 hover:-translate-y-2 transition-all duration-300 text-center shadow-xl group">
//               <div className="text-amber-400 text-5xl mb-6 group-hover:scale-110 transition-transform">🕉️</div>
//               <h4 className="text-2xl text-amber-300 font-bold mb-3 tracking-wide">Sanatan Path</h4>
//               <p className="text-gray-300 leading-relaxed text-sm">
//                 Walk the path of Dharma with personalized, interactive guidance rooted entirely in authentic Vedic philosophy.
//               </p>
//             </div>

//             {/* Feature 2 */}
//             <div className="bg-gradient-to-b from-amber-500/10 to-transparent border border-amber-500/30 p-8 rounded-3xl backdrop-blur-md hover:-translate-y-2 transition-all duration-300 text-center shadow-[0_0_30px_rgba(245,158,11,0.1)] group relative overflow-hidden">
//               <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-amber-400 to-transparent"></div>
//               <div className="text-amber-400 text-5xl mb-6 group-hover:scale-110 transition-transform">📖</div>
//               <h4 className="text-2xl text-amber-300 font-bold mb-3 tracking-wide">Divine Clarity</h4>
//               <p className="text-gray-300 leading-relaxed text-sm">
//                 Seek answers to life's deepest, most complex dilemmas through the timeless, unfailing wisdom of the Bhagavad Gita.
//               </p>
//             </div>

//             {/* Feature 3 */}
//             <div className="bg-white/5 border border-white/10 p-8 rounded-3xl backdrop-blur-md hover:bg-white/10 hover:-translate-y-2 transition-all duration-300 text-center shadow-xl group">
//               <div className="text-amber-400 text-5xl mb-6 group-hover:scale-110 transition-transform">🪷</div>
//               <h4 className="text-2xl text-amber-300 font-bold mb-3 tracking-wide">Inner Peace</h4>
//               <p className="text-gray-300 leading-relaxed text-sm">
//                 Surrender your modern anxieties at His feet and discover the ultimate tranquility of spiritual devotion.
//               </p>
//             </div>

//           </div>
//         </div>

//       </div>
//     </div>
//   );
// }

// export default Landing;

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import CurvedLoop from './CurvedLoop';

function Landing() {
  const navigate = useNavigate();
  const [isFixed, setIsFixed] = useState(true);
  const [opacity, setOpacity] = useState(1);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const viewportHeight = window.innerHeight;

      if (scrollY <= viewportHeight) {
        setIsFixed(true);
        const fadeStart = viewportHeight * 0.6;
        const fadeEnd = viewportHeight * 1.0;
        const newOpacity =
          scrollY < fadeStart
            ? 1
            : Math.max(0, 1 - (scrollY - fadeStart) / (fadeEnd - fadeStart));
        setOpacity(newOpacity);
      } else {
        setIsFixed(false);
        setOpacity(0);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div>
      {/* Custom Keyframes for Divine Animations */}
      <style>
        {`
          @keyframes float {
            0% { transform: translateY(0px); }
            50% { transform: translateY(-20px); }
            100% { transform: translateY(0px); }
          }
          .animate-float {
            animation: float 6s ease-in-out infinite;
          }
        `}
      </style>

      {/* Hero Section - STRICTLY UNTOUCHED */}
      <div className='bg-[#0a0c29] w-screen overflow-x-hidden relative flex items-center justify-center'>
        <div className='relative object-cover min-h-screen flex justify-center items-center z-10'>
          <img src="./swaroop.png" alt="Virat Swaroop" />
        </div>
        <div
          className={`${
            isFixed ? 'fixed' : 'absolute'
          } bottom-0 w-full bg-linear-to-t from-[#0a0c29]/80 via-[#0a0c29]/40 to-transparent py-10 z-20 flex flex-col items-center text-center pointer-events-none transition-all duration-500`}
          style={{
            top: isFixed ? 'auto' : '100vh',
            opacity: opacity,
          }}
        >
          <h1 className="font-bold text-white samarkan heading drop-shadow-[0_2px_10px_rgba(0,0,0,0.7)]">
            M.A.D.H.A.V.
          </h1>
          <h2 className="text-xl md:text-2xl text-gray-200 mt-2 drop-shadow-[0_1px_6px_rgba(0,0,0,0.6)] tracking-wide">
            Message of the Almighty's Divine Hymns And Values
          </h2>
        </div>
      </div>

      <div className='bg-[#0a0c29] w-screen flex flex-col items-center'>
        <div className='w-full absolute z-0 top-0'>
          <CurvedLoop 
            marqueeText='यदा यदा हि धर्मस्य ग्लानिर्भवति भारत । अभ्युत्थानमधर्मस्य तदात्मानं सृजाम्यहम्‌ ॥ 4.7॥ परित्राणाय साधूनां विनाशाय च दुष्कृताम्‌ । धर्मसंस्थापनार्थाय सम्भवामि युगे युगे ॥ 4.8 ॥' 
            speed={1.5} 
            curveAmount={-300} 
            direction='right' 
            interactive={true}
          />
        </div>
      </div>
      
      {/* Enhanced Devotional Non-Hero Section */}
      <div className='bg-[#0a0c29] w-screen relative overflow-hidden flex flex-col min-h-screen'>
        
        {/* Divine Cosmic Background Glows */}
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-blue-700/10 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-amber-600/10 rounded-full blur-[120px] pointer-events-none"></div>
        
        {/* Decorative Golden Divider */}
        <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-amber-500/50 to-transparent"></div>

        <div className='flex flex-col md:flex-row items-center justify-between px-6 md:px-20 py-24 md:py-32 relative z-10'>
          
          {/* Left Text & CTA Container */}
          <div className='flex flex-col items-center md:items-start text-center md:text-left w-full md:w-1/2 space-y-8 z-20'>
            
            <div className="inline-block px-5 py-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 backdrop-blur-md shadow-[0_0_15px_rgba(245,158,11,0.2)]">
              <span className="text-amber-300 text-sm font-semibold tracking-widest uppercase flex items-center gap-2 font-sans">
                <span className="text-lg">🦚</span> The Eternal Guide
              </span>
            </div>

            <h3 className='text-4xl md:text-5xl lg:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-200 drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)] leading-tight font-serif'>
              Explore The Wisdom <br className="hidden md:block"/> With The Sanctity Of Lord.
            </h3>

            <div className="relative pl-6 py-2 border-l-4 border-amber-500 max-w-lg">
              <div className="absolute -left-2 top-0 text-amber-500/30 text-5xl font-serif">"</div>
              <p className="text-gray-200 text-xl md:text-2xl font-light italic tracking-wide">
                Hey Parth, Karm Karo, <br/>
                <span className="text-amber-400 font-medium">Fal Ke Liye Main Baitha Hoon.</span>
              </p>
            </div>

            <button 
              onClick={() => navigate('/chat')} 
              className="relative group overflow-hidden rounded-full px-8 py-4 mt-6 font-bold text-slate-900 bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-400 shadow-[0_0_20px_rgba(251,191,36,0.4)] transition-all duration-500 hover:scale-105 hover:shadow-[0_0_40px_rgba(251,191,36,0.8)]"
            >
              <span className="relative z-10 flex items-center gap-3 text-lg font-sans">
                Talk To Madhav
                <svg className="w-6 h-6 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </span>
              <div className="absolute inset-0 bg-white/40 group-hover:translate-x-full transition-transform duration-700 ease-in-out -skew-x-12 -ml-8"></div>
            </button>
          </div>

          {/* Right Image Container */}
          <div className='flex justify-center items-center w-full md:w-1/2 mt-20 md:mt-0 relative'>
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/40 via-cyan-400/20 to-amber-500/30 rounded-full blur-[80px] animate-pulse"></div>
            <img 
              src="/vishnu.png" 
              alt="Vishnu Image" 
              className='w-[85%] md:w-[45vw] max-w-2xl relative z-10 drop-shadow-[0_0_40px_rgba(125,211,252,0.5)] animate-float' 
            />
          </div>
        </div>

        {/* Sharanagati (Surrender) Verse Section - Replaces the 'Pillars' */}
        <div className="relative z-10 flex flex-col items-center justify-center px-6 py-20 mt-auto">
          <div className="w-24 h-[1px] bg-amber-500/50 mb-10"></div>
          <p className="text-3xl md:text-4xl text-amber-300/80 font-medium tracking-wide mb-6 text-center font-serif leading-relaxed drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
            सर्वधर्मान्परित्यज्य मामेकं शरणं व्रज ।
          </p>
          <p className="text-gray-400 text-sm md:text-base font-light tracking-widest uppercase text-center max-w-2xl">
            Abandon all varieties of religion and just surrender unto Me.
          </p>
          <div className="w-24 h-[1px] bg-amber-500/50 mt-10"></div>
        </div>

        {/* Footer Section */}
        <footer className="w-full bg-[#050614]/80 backdrop-blur-md border-t border-amber-500/10 py-6 relative z-20 mt-auto">
          <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
            
            <p className="text-gray-400 text-sm font-light">
              Developed by <span className="text-amber-400/90 font-medium">Satvik Mishra</span>
            </p>

            <div className="flex flex-col items-center md:items-end">
              <span className="text-gray-500 text-[10px] tracking-widest uppercase mb-1.5">
                A technological venture of
              </span>
              <div className="flex items-center gap-2">
                <img 
                  src="ck_logo.png" 
                  alt="चन्द्र Katha Logo" 
                  className="w-7 h-7 object-contain drop-shadow-[0_0_8px_rgba(245,158,11,0.4)]" 
                />
                <span className="text-amber-300/90 font-serif text-lg tracking-wide">
                  चन्द्र Katha
                </span>
              </div>
            </div>

          </div>
        </footer>

      </div>
    </div>
  );
}

export default Landing;