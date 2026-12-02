import { useState, useRef, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './App.css';

const romanticPhrases = [
  "My better half",
  "I miss you most",
  "To the moon and back",
  "Tylee",
  "Forever yours",
  "You complete me"
];

export default function App() {
  const [stage, setStage] = useState('intro'); 
  const [runawayStitch, setRunawayStitch] = useState(null);
  const noBtnRef = useRef(null);
  const containerRef = useRef(null);
  const isAnimating = useRef(false);

  useEffect(() => {
    let timer;
    if (stage === 'intro') {
      timer = setTimeout(() => {
        setStage('greeting');
      }, 8000); // Slightly reduced from 9s to 8s to account for perceived mobile lag
    }
    return () => clearTimeout(timer);
  }, [stage]);

  const handleHi = () => {
    setStage('transition');
  };

  useEffect(() => {
    let timer;
    if (stage === 'transition') {
      timer = setTimeout(() => {
        setStage('question');
      }, 3000); // Reduced from 3.5s to 3s
    }
    return () => clearTimeout(timer);
  }, [stage]);

  const handleReplay = () => {
    setStage('intro');
    setRunawayStitch(null);
    isAnimating.current = false;
  };

  const handleNoInteract = useCallback((e) => {
    if (isAnimating.current) return;
    isAnimating.current = true;

    if (e.cancelable) e.preventDefault();

    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;

    if (noBtnRef.current) {
      noBtnRef.current.style.opacity = '0';
      noBtnRef.current.style.pointerEvents = 'none';
    }

    const rect = noBtnRef.current?.getBoundingClientRect();
    const startX = rect ? rect.left : clientX - 60;
    const startY = rect ? rect.top : clientY - 40;
    
    const endX = startX + (Math.random() > 0.5 ? 300 : -300);
    const endY = startY + (Math.random() > 0.5 ? 200 : -200);
    const randomRotation = Math.random() > 0.5 ? 30 : -30;

    setRunawayStitch({
      initialX: startX,
      initialY: startY,
      targetX: endX,
      targetY: endY,
      rotation: randomRotation,
    });

    setTimeout(() => {
      if (noBtnRef.current) {
        noBtnRef.current.style.opacity = '1';
        noBtnRef.current.style.pointerEvents = 'auto';
      }
      setRunawayStitch(null);
      isAnimating.current = false;
    }, 1000); // Reduced from 1200ms to 1000ms
  }, []);

  const handleYes = () => {
    setStage('success');
  };

  return (
    <div className="app-container" ref={containerRef}>
      <div className="neon-glow-bg" />

      <AnimatePresence>
        {(stage === 'transition' || stage === 'question') && (
          <motion.div
            className="stars-container"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2 }} // Slightly faster
          >
            {[...Array(30)].map((_, i) => (
              <div
                key={i}
                className="star"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 3}s`,
                  animationDuration: `${2 + Math.random() * 2}s`,
                }}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {stage === 'intro' && (
          <motion.div
            key="intro"
            className="stage"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.1, filter: 'blur(10px)' }}
            transition={{ duration: 1.2 }} // Slightly faster fade out
          >
            <div className="phrases-container">
              {romanticPhrases.map((phrase, index) => (
                <motion.div
                  key={index}
                  className="floating-phrase"
                  initial={{ opacity: 0, y: 50, scale: 0.8 }}
                  animate={{ 
                    opacity: [0, 0.6, 0.6, 0], 
                    y: [50, 0, -50, -100],
                    scale: [0.8, 1, 1, 0.9]
                  }}
                  transition={{ 
                    duration: 3.5, // Slightly faster float
                    delay: index * 1.5, // Tighter stagger
                    ease: "easeInOut"
                  }}
                >
                  {phrase}
                </motion.div>
              ))}
            </div>

            <div style={{ position: 'relative', zIndex: 10 }}>
              <svg viewBox="0 0 100 100" className="neon-rose">
                <path
                  className="rose-path"
                  d="M50 30 C 60 20, 80 30, 75 50 C 70 70, 50 80, 40 70 C 30 60, 20 40, 35 30 C 45 25, 55 30, 50 40"
                  fill="transparent"
                  stroke="#ff2d95"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  className="rose-path delay-1"
                  d="M50 40 C 60 45, 70 60, 50 70 C 30 80, 20 50, 40 40"
                  fill="transparent"
                  stroke="#ff6ec7"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  className="rose-path delay-2"
                  d="M50 70 L 50 90 M 50 80 L 40 75 M 50 85 L 60 80"
                  fill="transparent"
                  stroke="#00ffcc"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            
            <p className="neon-text rose-text" style={{ position: 'relative', zIndex: 10 }}>
              Tyrese + Tinyiko
            </p>
          </motion.div>
        )}

        {stage === 'greeting' && (
          <motion.div
            key="greeting"
            className="stage"
            initial={{ opacity: 0, y: 20 }} // Reduced from 30
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }} // Reduced from 0.5
          >
            <p className="neon-text">Hey Cuddle Bug 💕</p>
            <button className="neon-btn" onClick={handleHi}>
              Hi husby 👋
            </button>
          </motion.div>
        )}

        {stage === 'transition' && (
          <motion.div
            key="transition"
            className="stage"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.8 }} // Reduced from 1
          >
            <p className="neon-text" style={{ fontSize: 'clamp(1.2rem, 4vw, 2rem)' }}>
              I have a question for you...
            </p>
          </motion.div>
        )}

        {stage === 'question' && (
          <motion.div
            key="question"
            className="stage"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4 }} // Reduced from 0.5
          >
            <div className="stitch-placeholder">👾</div>
            <p className="neon-text" style={{ fontSize: 'clamp(1.3rem, 5vw, 2.2rem)' }}>
              Will you go out with me?
            </p>
            <div className="btn-row">
              <button className="neon-btn" onClick={handleYes}>
                Yes 💖
              </button>
              <button
                ref={noBtnRef}
                className="neon-btn"
                onTouchStart={handleNoInteract}
                onMouseEnter={handleNoInteract}
                style={{ transition: 'opacity 0.2s' }}
              >
                No
              </button>
            </div>
          </motion.div>
        )}

        {stage === 'success' && (
          <motion.div
            key="success"
            className="stage"
            initial={{ opacity: 0, scale: 0.7 }} // Starts slightly larger than 0.5 for speed
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 250, damping: 20 }} // Tighter spring
          >
            <p className="success-text">Yay! 🎉💕</p>
            <p className="neon-text" style={{ fontSize: 'clamp(1rem, 3.5vw, 1.5rem)' }}>
              I knew you'd say yes, Cuddle Bug!
            </p>
            <div className="stitch-placeholder" style={{ animation: 'bounce 1s infinite' }}>👾</div>
            
            <button className="neon-btn replay-btn" onClick={handleReplay}>
              Replay 🔄
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {runawayStitch && (
          <motion.div
            className="stitch-runaway"
            initial={{ x: runawayStitch.initialX, y: runawayStitch.initialY, opacity: 1, scale: 1 }}
            animate={{
              x: runawayStitch.targetX,
              y: runawayStitch.targetY,
              opacity: 0,
              scale: 0.6,
              rotate: runawayStitch.rotation,
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: 'easeIn' }} // Reduced from 1.1
          >
            👾
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}