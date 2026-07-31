import { useScrollReveal } from '../hooks/useScrollReveal';

/**
 * Reveal component — wraps children and animates them when they scroll into view.
 *
 * @param {object} props
 * @param {React.ReactNode} props.children
 * @param {'fade-up'|'fade-down'|'fade-left'|'fade-right'|'fade-in'|'scale-in'} props.direction - Animation direction
 * @param {number} props.delay - Delay in ms (0-1000), applied as staggered effect
 * @param {number} props.duration - Animation duration in ms, default 600
 * @param {number} props.threshold - IntersectionObserver threshold
 * @param {string} props.className - Additional CSS class
 * @param {string} props.rootMargin - IntersectionObserver rootMargin
 * @param {boolean} props.triggerOnce - Whether to only animate once, default true
 */
const Reveal = ({
  children,
  direction = 'fade-up',
  delay = 0,
  duration = 600,
  threshold,
  className = '',
  rootMargin,
  triggerOnce,
  ...rest
}) => {
  const { ref, isRevealed } = useScrollReveal({
    threshold,
    rootMargin,
    triggerOnce,
  });

  const style = {
    transition: `all ${duration}ms cubic-bezier(0.645, 0.045, 0.355, 1) ${delay}ms`,
  };

  const baseClass = `reveal reveal-${direction}`;
  const revealedClass = isRevealed ? 'revealed' : '';
  const finalClassName = [baseClass, revealedClass, className].filter(Boolean).join(' ');

  return (
    <div ref={ref} className={finalClassName} style={style} {...rest}>
      {children}
    </div>
  );
};

export default Reveal;
