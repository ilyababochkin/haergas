import { Link } from 'react-router-dom';

const Logo = ({ dark = false }) => {
  return (
    <Link to="/" className="inline-flex items-center select-none">
      <img
        src="/logo.jpg"
        alt="ХаёрГаз"
        className={`h-10 md:h-11 w-auto object-contain ${
          dark ? 'bg-white px-3 py-1.5' : ''
        }`}
      />
    </Link>
  );
};

export default Logo;