import { motion } from 'framer-motion';

const Star = ({ filled, onClick, size = 'w-8 h-8', readOnly, starNumber }) => {
  const Component = readOnly ? 'svg' : motion.svg;
  const props = readOnly
    ? {}
    : {
        whileHover: { scale: 1.2 },
        whileTap: { scale: 0.9 },
      };

  return (
    <Component
      {...props}
      onClick={onClick}
      data-testid={`star-${starNumber}`}
      className={`${size} ${readOnly ? '' : 'cursor-pointer'} transition-colors ${
        filled ? 'text-yellow-400' : 'text-gray-300'
      }`}
      fill="currentColor"
      viewBox="0 0 20 20"
    >
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </Component>
  );
};

const RatingStars = ({ rating, onRatingChange, readOnly = false, size = 'w-8 h-8' }) => {
  const sizeClass = size === 'sm' ? 'w-5 h-5' : size;

  return (
    <div className="flex space-x-1">
      {[1, 2, 3, 4, 5].map(star => (
        <Star
          key={star}
          starNumber={star}
          filled={star <= rating}
          onClick={() => !readOnly && onRatingChange && onRatingChange(star)}
          size={sizeClass}
          readOnly={readOnly}
        />
      ))}
    </div>
  );
};

export default RatingStars;
