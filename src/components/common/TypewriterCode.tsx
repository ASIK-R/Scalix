import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface TypewriterCodeProps {
  lines: string[];
  typeSpeed?: number;
  deleteSpeed?: number;
  pauseDuration?: number;
  className?: string;
}

const TypewriterCode: React.FC<TypewriterCodeProps> = ({
  lines,
  typeSpeed = 100,
  deleteSpeed = 50,
  pauseDuration = 2000,
  className = ''
}) => {
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPausing, setIsPausing] = useState(false);

  useEffect(() => {
    const currentLine = lines[currentLineIndex];
    
    if (isPausing) {
      const pauseTimer = setTimeout(() => {
        setIsPausing(false);
        setIsDeleting(true);
      }, pauseDuration);
      return () => clearTimeout(pauseTimer);
    }

    if (isDeleting) {
      if (currentText.length === 0) {
        setIsDeleting(false);
        setCurrentLineIndex((prev) => (prev + 1) % lines.length);
        return;
      }

      const deleteTimer = setTimeout(() => {
        setCurrentText(currentLine.substring(0, currentText.length - 1));
      }, deleteSpeed);

      return () => clearTimeout(deleteTimer);
    } else {
      if (currentText === currentLine) {
        setIsPausing(true);
        return;
      }

      const typeTimer = setTimeout(() => {
        setCurrentText(currentLine.substring(0, currentText.length + 1));
      }, typeSpeed);

      return () => clearTimeout(typeTimer);
    }
  }, [currentText, currentLineIndex, isDeleting, isPausing, lines, typeSpeed, deleteSpeed, pauseDuration]);

  return (
    <div className={`font-mono text-left ${className}`}>
      <div className="bg-gray-900/90 backdrop-blur-sm rounded-lg p-4 border border-gray-700/50">
        {/* Terminal Header */}
        <div className="flex items-center mb-3 pb-2 border-b border-gray-700/50">
          <div className="flex space-x-2">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
          </div>
          <div className="ml-4 text-gray-400 text-sm">terminal.js</div>
        </div>
        
        {/* Code Content */}
        <div className="min-h-[100px]">
          <div className="flex items-start">
            <span className="text-gray-500 mr-3 select-none">$</span>
            <div className="flex-1">
              <span className="text-green-400">{currentText}</span>
              <motion.span
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.8, repeat: Infinity, repeatType: "reverse" }}
                className="text-green-400 ml-1"
              >
                |
              </motion.span>
            </div>
          </div>
          
          {/* Static lines for context */}
          <div className="mt-2 space-y-1 text-gray-500 text-sm">
            <div>// Building the future, one line at a time</div>
            <div>// Ready to Flow? 🚀</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TypewriterCode;
