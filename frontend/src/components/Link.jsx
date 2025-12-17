import { useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useDarkMode } from '../context/DarkModeContext';

/**
 * Animated Link Component
 * 
 * Features:
 * - Underline slide animation on hover
 * - Smooth transitions
 * - Works with React Router
 */
const Link = ({ 
  to, 
  children, 
  className = '',
  external = false,
  ...props 
}) => {
  const { darkMode } = useDarkMode();
  const [isHovered, setIsHovered] = useState(false);

  const baseClasses = `
    relative inline-block
    ${darkMode ? 'text-dark-neon-cyan' : 'text-accent-purple'}
    font-medium
    transition-colors duration-300
    ${className}
  `;

  const linkContent = (
    <>
      <span className="relative z-10">{children}</span>
      <motion.span
        className={`
          absolute bottom-0 left-0 right-0 h-0.5
          ${darkMode ? 'bg-dark-neon-cyan' : 'bg-accent-red'}
        `}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: isHovered ? 1 : 0 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        style={{ originX: 0 }}
      />
    </>
  );

  if (external) {
    return (
      <a
        href={to}
        className={baseClasses}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        {...props}
      >
        {linkContent}
      </a>
    );
  }

  return (
    <RouterLink
      to={to}
      className={baseClasses}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      {...props}
    >
      {linkContent}
    </RouterLink>
  );
};

export default Link;

