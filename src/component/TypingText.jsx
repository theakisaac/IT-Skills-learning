
import { useState, useEffect } from "react";

const phrases = [
  "Boundlessly", "Limitlessly", "Endlessly",
];

function TypingText() {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

  const currentPhrase = phrases[phraseIndex];

  useEffect(() => {
    const delay = charIndex < currentPhrase.length ? 80 : 1500;

    const timer = setTimeout(() => {
      if (charIndex < currentPhrase.length) {
        setCharIndex(charIndex + 1);
      } else {
        setPhraseIndex(
          (previousIndex) => (previousIndex + 1) % phrases.length
        );

        setCharIndex(0);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [charIndex, currentPhrase]);
  
return (
  <span className="mb-5 sm:text-5xl md:text-5xl leading-base font-script text-primary">
    {currentPhrase.slice(0, charIndex)}

    <span className="ml-1 inline-block animate-pulse">|</span>
  </span>
);


}

export default TypingText;
