import React from 'react';
import { useInView } from 'react-intersection-observer';

interface AnimateOnScrollProps {
  children: React.ReactElement;
  animationClass?: string;
  triggerOnce?: boolean;
  threshold?: number;
  delay?: number;
}

const AnimateOnScroll: React.FC<AnimateOnScrollProps> = ({
  children,
  animationClass = 'animate-fade-in-up',
  triggerOnce = true,
  threshold = 0.1,
  delay = 0,
}) => {
  const { ref, inView } = useInView({
    triggerOnce,
    threshold,
  });

  const child = React.Children.only(children);
  
  const newClassName = `${child.props.className || ''} ${inView ? animationClass : 'opacity-0'}`;
  
  const newStyle = {
      ...child.props.style,
      transition: 'opacity 0.8s ease-out, transform 0.8s ease-out',
      transitionDelay: `${delay}ms`,
      transform: inView ? 'translateY(0)' : 'translateY(20px)',
  };
  
  // To avoid applying two animation classes at once, we conditionally add the animation class
  // but control the state with opacity and transform transitions.
  const finalClassName = `${child.props.className || ''} transition-all duration-800 ease-out`;

  return React.cloneElement(child, {
    ref,
    className: `${finalClassName} ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`,
    style: { ...child.props.style, transitionDelay: `${delay}ms` },
  });
};

export default AnimateOnScroll;