import React from 'react';
import { Link } from 'react-router-dom';
import { Activity } from 'lucide-react';

export default function Navbar() {
    return (
        <nav className="bg-white shadow-md sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-20">
                    <div className="flex items-center">
                        <Link to="/" className="flex-shrink-0 flex items-center gap-2">
                            <Activity className="h-8 w-8 text-medical-blue" />
                            <span className="text-2xl font-bold text-medical-blue tracking-tight">NeuroScreen</span>
                        </Link>
                    </div>
                    <div className="flex items-center space-x-8">
                        <Link to="/" className="text-lg font-medium text-gray-700 hover:text-medical-blue transition-colors p-2">
                            Home
                        </Link>
                        <Link to="/test" className="text-lg font-medium text-gray-700 hover:text-medical-blue transition-colors p-2">
                            Test Battery
                        </Link>
                        <Link to="/results" className="text-lg font-medium text-gray-700 hover:text-medical-blue transition-colors p-2">
                            Results
                        </Link>
                        <Link to="/education" className="text-lg font-medium text-gray-700 hover:text-medical-blue transition-colors p-2">
                            Learn
                        </Link>
                        <button className="btn-primary text-base px-5 py-2">
                            Login
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
}
