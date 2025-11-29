import React, { useEffect, useRef } from 'react';
import anime from 'animejs';

const Typewriter = ({ text, className }) => {
  const textRef = useRef(null);

  useEffect(() => {
    // Wrap every letter in a span
    textRef.current.innerHTML = text.replace(/\S/g, "<span class='letter'>$&</span>");

    anime.timeline({ loop: false })
      .add({
        targets: '.letter',
        opacity: [0, 1],
        translateX: [40, 0],
        translateZ: 0,
        scale: [0.3, 1],
        easing: "easeOutExpo",
        duration: 800,
        delay: (el, i) => 30 * i
      });
  }, [text]);

  return (
    <div ref={textRef} className={`inline-block ${className}`}>
      {text}
    </div>
  );
};

export default Typewriter;