import { Link } from 'react-router-dom';
import { Home, Building2, Mail } from 'lucide-react';
import { useState } from 'react';
import AdminPopup from './AdminPopup';

const Navbar = () => {
  const [showAdminPopup, setShowAdminPopup] = useState(false);

  const handleLogoDoubleClick = () => {
    setShowAdminPopup(true);
  };

  return (
    <>
      <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link 
              to="/" 
              onDoubleClick={handleLogoDoubleClick}
              className="flex items-center gap-2 font-bold text-2xl text-primary hover:opacity-80 transition-opacity cursor-pointer select-none"
            >
              <Building2 className="w-8 h-8 text-accent" />
              <span className="gradient-text">PrimeProperties</span>
            </Link>
            
            <div className="flex items-center gap-6">
              <Link 
                to="/" 
                className="flex items-center gap-2 text-foreground hover:text-accent transition-colors font-medium"
              >
                <Home className="w-4 h-4" />
                <span className="hidden sm:inline">Home</span>
              </Link>
              <Link 
                to="/listings" 
                className="flex items-center gap-2 text-foreground hover:text-accent transition-colors font-medium"
              >
                <Building2 className="w-4 h-4" />
                <span className="hidden sm:inline">Listings</span>
              </Link>
              <Link 
                to="/contact" 
                className="flex items-center gap-2 text-foreground hover:text-accent transition-colors font-medium"
              >
                <Mail className="w-4 h-4" />
                <span className="hidden sm:inline">Contact</span>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {showAdminPopup && <AdminPopup onClose={() => setShowAdminPopup(false)} />}
    </>
  );
};

export default Navbar;
