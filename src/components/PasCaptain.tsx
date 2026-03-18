import React from 'react';
import { motion } from 'motion/react';

interface PasCaptainProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  withBubble?: string;
}

export const PasCaptain: React.FC<PasCaptainProps> = ({ 
  className = '', 
  size = 'md',
  withBubble 
}) => {
  const sizes = {
    sm: 'w-12 h-12',
    md: 'w-24 h-24',
    lg: 'w-48 h-48',
    xl: 'w-64 h-64'
  };

  return (
    <div className={`relative flex items-center ${className}`}>
      <motion.img
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        src="https://res.cloudinary.com/dd8pjjxsm/image/upload/v1772809660/file_000000004a9c71fd9c4b8e6627b247c5_ult0hy.png"
        alt="PasCaptain - Your Shipping Expert"
        className={`${sizes[size]} object-contain drop-shadow-xl`}
        referrerPolicy="no-referrer"
      />
      {withBubble && (
        <motion.div
          initial={{ scale: 0.8, opacity: 0, x: -20 }}
          animate={{ scale: 1, opacity: 1, x: 0 }}
          transition={{ delay: 0.3, type: 'spring' }}
          className="ml-4 bg-white p-4 rounded-2xl rounded-bl-none shadow-lg border border-primary/10 max-w-xs relative"
        >
          <p className="text-sm font-medium text-secondary leading-relaxed">
            {withBubble}
          </p>
          <div className="absolute -left-2 bottom-0 w-4 h-4 bg-white transform rotate-45 border-l border-b border-primary/10" />
        </motion.div>
      )}
    </div>
  );
};
