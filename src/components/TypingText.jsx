import React, { useState, useEffect } from 'react';

const words = [
  "Data Analyst",
  "Web Developer",
  "AI/ML Enthusiast",
];

const TypingText = () => {
  const [index, setIndex] = useState(0); // Index of the current word in the 'words' array
  const [subIndex, setSubIndex] = useState(0); // Index of the letter being displayed
  const [reverse, setReverse] = useState(false); // Controls typing (false) or deleting (true)
  const [text, setText] = useState(''); // The text currently visible

  // Effect to handle the typing and deleting animation
  useEffect(() => {
    // 1. TYPING (reverse is false)
    if (subIndex < words[index].length && !reverse) {
      const timeout = setTimeout(() => {
        setText(words[index].substring(0, subIndex + 1));
        setSubIndex(subIndex + 1);
      }, 100); // Typing speed (100ms per letter)
      return () => clearTimeout(timeout);
    } 
    
    // 2. PAUSE at end of word (reverse is still false)
    else if (subIndex === words[index].length && !reverse) {
      const timeout = setTimeout(() => {
        setReverse(true); // Start deleting
      }, 1500); // Pause time before deleting (1500ms)
      return () => clearTimeout(timeout);
    } 
    
    // 3. DELETING (reverse is true)
    else if (subIndex > 0 && reverse) {
      const timeout = setTimeout(() => {
        setText(words[index].substring(0, subIndex - 1));
        setSubIndex(subIndex - 1);
      }, 50); // Deleting speed (50ms per letter - faster than typing)
      return () => clearTimeout(timeout);
    } 
    
    // 4. SWITCH to next word (subIndex is 0 and reverse is true)
    else if (subIndex === 0 && reverse) {
      setReverse(false); // Start typing again
      setIndex((prevIndex) => (prevIndex + 1) % words.length); // Cycle to next word
    }
  }, [subIndex, index, reverse, text]);

  return (
    <span className="inline-block">
      {text}
      {/* Blinking Cursor */}
      <span className="font-light animate-pulse text-cyan-400"> |</span>
    </span>
  );
};

export default TypingText;