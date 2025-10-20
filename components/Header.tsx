
import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { BuildingOffice2Icon, Bars3Icon, XMarkIcon, PhoneIcon } from '@heroicons/react/24/solid';

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'About Us', href: '/about' },
  { name: 'Services', href: '/services' },
  { name: 'Portfolio', href: '/portfolio' },
  { name: 'Contact', href: '/contact' },
];

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <NavLink to="/" className="flex items-center space-x-2">
              <BuildingOffice2Icon className="h-8 w-8 text-blue-600" />
              <span className="text-xl font-bold text-gray-900">Signature Solutions LLC</span>
            </NavLink>
          </div>

          <div className="hidden md:flex md:items-center md:space-x-8">
            {navigation.map((item) => (
              <NavLink
                key={item.name}
                to={item.href}
                className={({ isActive }) =>
                  `text-base font-medium transition-colors duration-200 hover:text-blue-600 ${
                    isActive ? 'text-blue-600' : 'text-gray-600'
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}
             <a href="tel:208-761-3435" className="inline-flex items-center px-4 py-2 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700">
                <PhoneIcon className="h-5 w-5 mr-2" />
                (208) 761-3435
            </a>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <XMarkIcon className="block h-6 w-6" /> : <Bars3Icon className="block h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navigation.map((item) => (
              <NavLink
                key={item.name}
                to={item.href}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 hover:bg-gray-100 hover:text-blue-600 ${
                    isActive ? 'bg-blue-50 text-blue-700' : 'text-gray-600'
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}
             <a href="tel:208-761-3435" className="block w-full text-left px-3 py-2 mt-2 rounded-md text-base font-medium text-white bg-blue-600 hover:bg-blue-700">
                Call (208) 761-3435
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
