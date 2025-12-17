import { useState } from 'react';
import { motion } from 'framer-motion';
import { useDarkMode } from '../context/DarkModeContext';

/**
 * Floating Label Input Component
 * 
 * Features:
 * - Floating label animation
 * - Smooth border transitions on focus
 * - Dark mode support
 * - Accessible form input
 */
const Input = ({
  label,
  type = 'text',
  value,
  onChange,
  placeholder,
  className = '',
  ...props
}) => {
  const { darkMode } = useDarkMode();
  const [isFocused, setIsFocused] = useState(false);
  const [hasValue, setHasValue] = useState(!!value);

  const handleChange = (e) => {
    setHasValue(e.target.value.length > 0);
    onChange?.(e);
  };

  const handleFocus = () => {
    setIsFocused(true);
  };

  const handleBlur = () => {
    setIsFocused(false);
  };

  const isLabelFloating = isFocused || hasValue;

  return (
    <div className={`relative ${className}`}>
      <motion.input
        type={type}
        value={value}
        onChange={handleChange}
        onFocus={handleFocus}
        onBlur={handleBlur}
        className={`
          w-full px-4 pt-6 pb-2
          bg-transparent
          border-b-2
          ${darkMode 
            ? 'border-dark-medium-charcoal text-dark-neon-cyan focus:border-dark-neon-cyan' 
            : 'border-luxury-grey text-luxury-black focus:border-luxury-black'
          }
          outline-none
          transition-colors duration-300
        `}
        {...props}
      />
      
      <motion.label
        className={`
          absolute left-4
          ${darkMode ? 'text-dark-medium-charcoal' : 'text-luxury-charcoal'}
          pointer-events-none
          origin-left
        `}
        animate={{
          y: isLabelFloating ? -8 : 0,
          scale: isLabelFloating ? 0.85 : 1,
        }}
        transition={{
          type: 'spring',
          stiffness: 300,
          damping: 30
        }}
      >
        {label || placeholder}
      </motion.label>

      {/* Animated underline */}
      <motion.div
        className={`
          absolute bottom-0 left-0 right-0 h-0.5
          ${darkMode ? 'bg-dark-neon-cyan' : 'bg-luxury-black'}
        `}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: isFocused ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      />
    </div>
  );
};

export default Input;

