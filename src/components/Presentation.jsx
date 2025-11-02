import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./Presentation.css";

export default function Presentation() {
  const [text, setText] = useState("");
  const [slides, setSlides] = useState([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showPresentation, setShowPresentation] = useState(false);
  const [fontColor, setFontColor] = useState("#ffffff");
  const [transition, setTransition] = useState("none");

  const startPresentation = () => {
    const paragraphs = text
      .split(/\n\s*\n/)
      .map((p) => p.trim())
      .filter((p) => p.length > 0);
    setSlides(paragraphs);
    setShowPresentation(true);
    setCurrentSlide(0);
  };

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) setCurrentSlide((s) => s + 1);
  };

  const prevSlide = () => {
    if (currentSlide > 0) setCurrentSlide((s) => s - 1);
  };

  const exitPresentation = () => {
    setShowPresentation(false);
    setCurrentSlide(0);
  };

  const transitions = {
    none: { opacity: 1 },
    fade: { opacity: [0, 1], transition: { duration: 0.8 } },
    slide: { x: [-200, 0], opacity: [0, 1], transition: { duration: 0.8 } },
  };

  // ✅ Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "ArrowRight") nextSlide();
      if (e.key === "ArrowLeft") prevSlide();
      if (e.key === "Escape") exitPresentation();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentSlide, slides]);

  return (
    <div>
      {!showPresentation ? (
        <div className="presentation-setup">
          <h1>Create Your Presentation</h1>
          <textarea
            placeholder="Enter your paragraphs (separate each paragraph with a blank line)..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <div className="controls">
            <label>
              Font Color:
              <input
                type="color"
                value={fontColor}
                onChange={(e) => setFontColor(e.target.value)}
              />
            </label>

            <label>
              Transition:
              <select
                value={transition}
                onChange={(e) => setTransition(e.target.value)}
              >
                <option value="none">None</option>
                <option value="fade">Fade</option>
                <option value="slide">Slide</option>
              </select>
            </label>

            <button onClick={startPresentation}>Start Presentation</button>
          </div>
        </div>
      ) : (
        <div
          className="presentation-screen"
          style={{
            background: "linear-gradient(135deg, #000000, #434343)",
            color: fontColor,
          }}
          onClick={(e) => {
            const x = e.clientX / window.innerWidth;
            if (x < 0.4) prevSlide();
            else nextSlide();
          }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              className="slide"
              initial={{ opacity: 0 }}
              animate={transitions[transition]}
              exit={{ opacity: 0 }}
            >
              <p className="slide-text">{slides[currentSlide]}</p>
            </motion.div>
          </AnimatePresence>

          <button className="exit-btn" onClick={exitPresentation}>
            Exit
          </button>
        </div>
      )}
    </div>
  );
}
