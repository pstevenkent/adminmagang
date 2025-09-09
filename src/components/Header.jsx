import React from 'react';

const NavButton = ({ children, onClick, isActive }) => (
  <button
    onClick={onClick}
    className={`px-4 py-2 text-sm font-bold uppercase tracking-wider rounded-md transition-all duration-300 ${
      isActive
        ? 'bg-porscheRed text-white shadow-md'
        : 'text-black hover:bg-white/80'
    }`}
  >
    {children}
  </button>
);

export default function Header({ page, setPage }) {
  return (
    <header className="w-full backdrop-blur-sm p-7 rounded-t-xl">
      <div className="flex items-center justify-between">
        
        <div className="text-left flex-shrink-0">
        <img 
            src="/images/Porsche_wordmark_black_rgb.png"
            alt="Porsche Logo" 
            className="h-5"
          />
        </div>
        
        <nav className="flex items-center space-x-8">
          <NavButton onClick={() => setPage('addcar')} isActive={page === 'addcar'}>
            Add Car
          </NavButton>
          <NavButton onClick={() => setPage('listcar')} isActive={page === 'listcar'}>
            List Car
          </NavButton>
          <NavButton onClick={() => setPage('historyservis')} isActive={page === 'historyservis'}>
            History Servis
          </NavButton>
          <NavButton onClick={() => setPage('partsinden')} isActive={page === 'partsinden'}>
            Parts Inden
          </NavButton>
        
        </nav>

      </div>
    </header>
  );
}