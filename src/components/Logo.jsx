const Logo = ({ dark = false }) => {
  return (
    <div 
      className={`flex items-center select-none ${
        dark ? 'bg-white px-3 py-2 rounded-xl shadow-md' : ''
      }`}
    >
      <img
        src="/logo.jpg"
        alt="ХаерГаз"
        className="h-10 md:h-12 w-auto object-contain"
      />
    </div>
  );
};

export default Logo;