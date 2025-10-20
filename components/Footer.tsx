
import React from 'react';
import { NavLink } from 'react-router-dom';
import { BuildingOffice2Icon, PhoneIcon, MapPinIcon, ClockIcon } from '@heroicons/react/24/solid';

const Footer: React.FC = () => {
    return (
        <footer className="bg-gray-800 text-white">
            <div className="container mx-auto py-12 px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {/* Company Info */}
                    <div className="space-y-4">
                        <NavLink to="/" className="flex items-center space-x-2">
                            <BuildingOffice2Icon className="h-8 w-8 text-blue-400" />
                            <span className="text-xl font-bold">Signature Solutions LLC</span>
                        </NavLink>
                        <p className="text-gray-400">Your trusted general contractor for residential and commercial projects in the Treasure Valley.</p>
                        <p className="text-sm text-gray-500">Founded: June 8, 2023</p>
                    </div>

                    {/* Contact Details */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold text-gray-200 uppercase tracking-wider">Contact Us</h3>
                        <ul className="space-y-2 text-gray-400">
                            <li className="flex items-start">
                                <MapPinIcon className="h-5 w-5 mr-3 mt-1 flex-shrink-0" />
                                <span>Boise, ID 83704</span>
                            </li>
                            <li className="flex items-center">
                                <PhoneIcon className="h-5 w-5 mr-3" />
                                <a href="tel:208-761-3435" className="hover:text-blue-400">(208) 761-3435</a>
                            </li>
                            <li className="flex items-start">
                                <ClockIcon className="h-5 w-5 mr-3 mt-1 flex-shrink-0" />
                                <div>
                                    <p>Mon – Fri: 9am – 5pm</p>
                                    <p>Sat – Sun: Closed</p>
                                </div>
                            </li>
                        </ul>
                    </div>

                    {/* Service Areas */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold text-gray-200 uppercase tracking-wider">Service Areas</h3>
                        <ul className="space-y-2 text-gray-400 list-disc list-inside">
                            <li>Boise</li>
                            <li>Meridian</li>
                            <li>Nampa</li>
                            <li>Caldwell</li>
                            <li>Eagle</li>
                            <li>Kuna</li>
                            <li>And surrounding Treasure Valley communities</li>
                        </ul>
                    </div>
                    
                    {/* Quick Links */}
                     <div className="space-y-4">
                        <h3 className="text-lg font-semibold text-gray-200 uppercase tracking-wider">Quick Links</h3>
                        <ul className="space-y-2">
                           <li><NavLink to="/about" className="text-gray-400 hover:text-blue-400">About Us</NavLink></li>
                           <li><NavLink to="/services" className="text-gray-400 hover:text-blue-400">Our Services</NavLink></li>
                           <li><NavLink to="/portfolio" className="text-gray-400 hover:text-blue-400">Project Portfolio</NavLink></li>
                           <li><NavLink to="/contact" className="text-gray-400 hover:text-blue-400">Request a Quote</NavLink></li>
                        </ul>
                    </div>
                </div>

                <div className="mt-12 border-t border-gray-700 pt-8 text-center text-gray-500">
                    <p>&copy; {new Date().getFullYear()} Signature Solutions LLC. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
