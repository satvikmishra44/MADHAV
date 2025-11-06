import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import CurvedLoop from './CurvedLoop'; // Adjust path as needed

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
        // Fade out gradually between 0.6vh to 1vh scroll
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
      {/* Hero Section */}
      <div className='bg-[#0a0c29] w-screen overflow-x-hidden relative flex items-center justify-center'>
        <div className='relative object-cover min-h-screen flex justify-center items-center z-10'>
          <img src="./swaroop.png" alt="Virat Swaroop" />
        </div>

        {/* Overlay for better readability */}
        <div
          className={`${
            isFixed ? 'fixed' : 'absolute'
          } bottom-0 w-full bg-gradient-to-t from-[#0a0c29]/80 via-[#0a0c29]/40 to-transparent py-10 z-20 flex flex-col items-center text-center pointer-events-none transition-all duration-500`}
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

      {/* First Curved Loop Section */}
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

      {/* Main Content Section */}
      <div className='bg-[#0a0c29] w-screen flex flex-col md:flex-row items-center py-44'>
        <div className='text-center w-full subheading text-white text-xl font-bold md:text-2xl'>
          Explore The Wisdom With The Sanctity Of Lord. <br /> 
          Hey Parth, Karm Karo, Fal Ke Liye Main Baitha Hoon
          <br />
          <button 
            onClick={() => navigate('/chat')} 
            className="inline-block cursor-pointer items-center justify-center rounded-xl border-[1.58px] border-zinc-600 bg-zinc-950 px-5 py-3 font-medium text-slate-200 shadow-md transition-all duration-300 hover:[transform:translateY(-.335rem)] hover:shadow-xl mt-6"
          >
            Talk To Madhav
          </button>
        </div>
        <div className='flex justify-center items-center w-full z-10'>
          <img src="/vishnu.png" alt="Vishnu Image" className='w-full md:w-[50vw] mt-10' />
        </div>
      </div>

      {/* Optional: Second Curved Loop Section (currently commented in your code) */}
      {/* <div className='bg-[#0a0c29] w-screen flex flex-col items-center'>
        <div className='w-full absolute z-0'>
          <CurvedLoop 
            marqueeText='योगस्थः कुरु कर्माणि सङ्गं त्यक्त्वा धनञ्जय। सिद्ध्यसिद्ध्योः समो भूत्वा समत्वं योग उच्यते।।' 
            speed={1.5} 
            curveAmount={300} 
            direction='right' 
            interactive={true}
          />
        </div>
      </div> */}
    </div>
  );
}

export default Landing;
