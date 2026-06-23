import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
// import { AvocadoLogo } from './AvocadoLogo';
import { useState } from 'react';

export const Navbar = () => {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
   <nav className="sticky top-0 z-50 bg-white shadow-md border-b border-green-100">
  <div className="container mx-auto px-6">
    <div className="flex justify-between items-center h-20">

      {/* Logo */}
      <Link to="/" className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-full bg-green-700 flex items-center justify-center text-white font-bold text-xl">
          🌱
        </div>

        <div>
          <h1 className="text-2xl font-bold text-green-800">
            Greenstone
          </h1>
          <p className="text-xs text-green-600">
            Avocado Farm & Nursery
          </p>
        </div>
      </Link>

      {/* Desktop Menu */}
      <div className="hidden md:flex items-center gap-8">

        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/products">Products</NavLink>
        <NavLink to="/farming">Farming</NavLink>
        <NavLink to="/gallery">Gallery</NavLink>
        <NavLink to="/contact">Contact</NavLink>

        {isAuthenticated ? (
          <>
            <NavLink to="/dashboard">Dashboard</NavLink>

            <button
              onClick={handleLogout}
              className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link
              to="/login"
              className="text-green-700 font-medium"
            >
              Login
            </Link>

            <Link
              to="/signup"
              className="bg-green-700 text-white px-5 py-2 rounded-lg hover:bg-green-800 transition"
            >
              Sign Up
            </Link>
          </>
        )}
      </div>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden text-green-800"
        onClick={() => setIsOpen(!isOpen)}
      >
        ☰
      </button>

    </div>
  </div>
</nav>
  );
};

const NavLink = ({ to, children }) => (
  <Link to={to} className="hover:text-avocado-light transition-colors duration-300">
    {children}
  </Link>
);

const MobileNavLink = ({ to, onClick, children }) => (
  <Link 
    to={to} 
    onClick={onClick}
    className="block hover:text-avocado-light transition-colors duration-300 py-2"
  >
    {children}
  </Link>
);