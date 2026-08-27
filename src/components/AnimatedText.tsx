import React from 'react';
import { motion } from 'motion/react';

interface AnimatedTextProps {
  text: string;
  className?: string;
  el?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span' | 'div';
  direction?: 'left' | 'right' | 'bottom';
  delay?: number;
  staggerDuration?: number;
  type?: 'letters' | 'words';
  once?: boolean;
}

export const AnimatedText: React.FC<AnimatedTextProps> = ({
  text,
  className = '',
  el: Tag = 'div',
  direction = 'left',
  delay = 0,
  staggerDuration = 0.025,
  type = 'letters',
  once = true,
}) => {
  const getInitialOffset = () => {
    switch (direction) {
      case 'left':
        return { x: -36, y: 0, rotateY: 25 };
      case 'right':
        return { x: 36, y: 0, rotateY: -25 };
      case 'bottom':
      default:
        return { x: 0, y: 30, rotateX: 30 };
    }
  };

  const initial = getInitialOffset();

  if (type === 'letters') {
    const words = text.split(' ');

    const containerVariants = {
      hidden: {},
      visible: {
        transition: {
          staggerChildren: staggerDuration,
          delayChildren: delay,
        },
      },
    };

    const letterVariants = {
      hidden: {
        opacity: 0,
        x: initial.x,
        y: initial.y,
        rotateY: initial.rotateY || 0,
        rotateX: initial.rotateX || 0,
        filter: 'blur(4px)',
      },
      visible: {
        opacity: 1,
        x: 0,
        y: 0,
        rotateY: 0,
        rotateX: 0,
        filter: 'blur(0px)',
        transition: {
          duration: 0.5,
          ease: [0.22, 1, 0.36, 1],
        },
      },
    };

    return (
      <Tag className={className}>
        <motion.span
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once, margin: '-40px' }}
          className="inline-block"
          style={{ perspective: '800px' }}
        >
          {words.map((word, wordIndex) => (
            <span key={wordIndex} className="inline-block whitespace-nowrap mr-[0.28em] last:mr-0">
              {Array.from(word).map((char, charIndex) => (
                <motion.span
                  key={charIndex}
                  variants={letterVariants}
                  className="inline-block origin-left"
                >
                  {char}
                </motion.span>
              ))}
            </span>
          ))}
        </motion.span>
      </Tag>
    );
  }

  // Word-by-word animation
  const words = text.split(' ');

  const wordContainerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: staggerDuration * 2.5,
        delayChildren: delay,
      },
    },
  };

  const wordItemVariants = {
    hidden: {
      opacity: 0,
      x: initial.x,
      y: initial.y,
      filter: 'blur(4px)',
    },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      filter: 'blur(0px)',
      transition: {
        duration: 0.55,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <Tag className={className}>
      <motion.span
        variants={wordContainerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once, margin: '-40px' }}
        className="inline-block"
      >
        {words.map((word, i) => (
          <motion.span
            key={i}
            variants={wordItemVariants}
            className="inline-block mr-[0.25em] last:mr-0"
          >
            {word}
          </motion.span>
        ))}
      </motion.span>
    </Tag>
  );
};
