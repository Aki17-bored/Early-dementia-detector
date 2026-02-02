import React from 'react';
import { Link } from 'react-router-dom';
import { ClipboardCheck, Puzzle, FileText, ArrowRight } from 'lucide-react';

export default function HomePage() {
    return (
        <div className="flex flex-col min-h-screen">
            {/* Hero Section */}
            <section className="bg-gradient-to-br from-blue-50 to-indigo-50 py-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
                    <div className="md:w-1/2 space-y-6">
                        <h1 className="text-4xl md:text-5xl font-extrabold text-medical-blue leading-tight shadow-sm">
                            Early Detection for a Healthier Future
                        </h1>
                        <p className="text-xl text-gray-700 leading-relaxed max-w-2xl">
                            NeuroScreen represents a new approach to cognitive health monitoring.
                            Designed for ease of use, our multi-modal assessment helps track memory, logic, and speech patterns over time.
                        </p>
                        <div className="pt-4 flex flex-col sm:flex-row gap-4">
                            <Link to="/test" className="btn-primary inline-flex items-center justify-center gap-2">
                                Start Assessment <ArrowRight className="h-5 w-5" />
                            </Link>
                            <Link to="/education" className="btn-secondary bg-white text-medical-blue border-2 border-medical-blue hover:bg-blue-50 inline-flex items-center justify-center">
                                Learn More
                            </Link>
                        </div>
                        <p className="text-sm text-gray-500 italic pt-2">
                            * Student Research Project - Not a Medical Device
                        </p>
                    </div>
                    <div className="md:w-1/2 flex justify-center">
                        {/* Placeholder for Hero Image - generated via code or asset */}
                        <div className="w-full max-w-md h-80 bg-white rounded-2xl shadow-xl flex items-center justify-center border border-gray-100 overflow-hidden relative">
                            <div className="absolute inset-0 bg-calming-teal opacity-10 pattern-grid-lg"></div>
                            <span className="text-gray-400 font-medium">Hero Visualization</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section className="py-16 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-gray-900">How It Works</h2>
                        <p className="text-xl text-gray-600 mt-4 max-w-3xl mx-auto">
                            Three simple steps to build a comprehensive cognitive profile.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="card text-center hover:transform hover:-translate-y-1 transition-transform duration-300">
                            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6 text-medical-blue">
                                <ClipboardCheck className="h-8 w-8" />
                            </div>
                            <h3 className="text-2xl font-bold mb-3 text-gray-900">1. Intake</h3>
                            <p className="text-gray-600 text-lg">
                                Quick questionnaires for the caregiver and patient to establish a baseline.
                            </p>
                        </div>

                        <div className="card text-center hover:transform hover:-translate-y-1 transition-transform duration-300">
                            <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-6 text-calming-teal">
                                <Puzzle className="h-8 w-8" />
                            </div>
                            <h3 className="text-2xl font-bold mb-3 text-gray-900">2. Games</h3>
                            <p className="text-gray-600 text-lg">
                                Engaging puzzles and voice tasks designed to test memory, logic, and speech.
                            </p>
                        </div>

                        <div className="card text-center hover:transform hover:-translate-y-1 transition-transform duration-300">
                            <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-6 text-indigo-600">
                                <FileText className="h-8 w-8" />
                            </div>
                            <h3 className="text-2xl font-bold mb-3 text-gray-900">3. Report</h3>
                            <p className="text-gray-600 text-lg">
                                Receive instant, detailed analytics on 5 key cognitive domains.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
