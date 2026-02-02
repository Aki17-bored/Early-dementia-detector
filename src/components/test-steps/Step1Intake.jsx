import React, { useState } from 'react';
import { useTest } from '../../context/TestContext';
import { Check, X } from 'lucide-react';

const AD8_QUESTIONS = [
    "Problems with judgment (e.g., bad financial decisions)?",
    "Less interest in hobbies/activities?",
    "Repeats the same things over and over?",
    "Trouble learning how to use a tool, appliance, or gadget?",
    "Forgets correct month or year?",
    "Trouble handling complicated financial affairs?",
    "Trouble remembering appointments?",
    "Daily problems with thinking and/or memory?"
];

export default function Step1Intake() {
    const { updateIntake, nextStep } = useTest();
    const [ad8Responses, setAd8Responses] = useState(new Array(8).fill(false));
    const [gdsScore, setGdsScore] = useState(0);
    const [smellLoss, setSmellLoss] = useState(false);

    const toggleAd8 = (index) => {
        const newResponses = [...ad8Responses];
        newResponses[index] = !newResponses[index];
        setAd8Responses(newResponses);

        // Auto-calculate score
        const score = newResponses.filter(Boolean).length;
        updateIntake('ad8Score', score);
    };

    const handleNext = () => {
        updateIntake('biomarkers', { smellLoss });
        updateIntake('gdsScore', gdsScore); // Simplified GDS input for prototype
        nextStep();
    };

    return (
        <div className="max-w-3xl mx-auto space-y-8 animate-fade-in">
            <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-gray-900">Step 1: Intake & Health Check</h2>
                <p className="text-gray-600">To be completed by the caregiver or patient.</p>
            </div>

            {/* AD8 Section */}
            <div className="card">
                <h3 className="text-xl font-bold text-medical-blue mb-4">Caregiver Assessment (AD8)</h3>
                <p className="mb-4 text-sm text-gray-500">Has there been a change in the past few years? Click <strong>Yes</strong> if applies.</p>
                <div className="space-y-3">
                    {AD8_QUESTIONS.map((q, idx) => (
                        <div key={idx}
                            onClick={() => toggleAd8(idx)}
                            className={`flex items-center justify-between p-4 rounded-lg border cursor-pointer transition-colors ${ad8Responses[idx] ? 'bg-blue-50 border-medical-blue' : 'bg-white border-gray-200 hover:bg-gray-50'
                                }`}>
                            <span className="text-lg font-medium text-gray-800">{q}</span>
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${ad8Responses[idx] ? 'bg-medical-blue text-white' : 'bg-gray-200'
                                }`}>
                                {ad8Responses[idx] && <Check className="w-5 h-5" />}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Biomarkers */}
            <div className="card">
                <h3 className="text-xl font-bold text-medical-blue mb-4">Biomarkers</h3>
                <div className="space-y-4">
                    <label className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <span className="text-lg font-medium">Have you noticed a loss of smell?</span>
                        <select
                            value={smellLoss ? "yes" : "no"}
                            onChange={(e) => setSmellLoss(e.target.value === 'yes')}
                            className="ml-4 p-2 border border-gray-300 rounded-md focus:border-medical-blue focus:ring-1 focus:ring-medical-blue"
                        >
                            <option value="no">No</option>
                            <option value="yes">Yes</option>
                        </select>
                    </label>

                    {/* Simulate GDS for brevity */}
                    <div className="p-4 bg-gray-50 rounded-lg">
                        <span className="text-lg font-medium block mb-2">Depression Screening (GDS-15) Score (0-15)</span>
                        <input
                            type="number"
                            min="0" max="15"
                            value={gdsScore}
                            onChange={(e) => setGdsScore(parseInt(e.target.value) || 0)}
                            className="w-full p-2 border border-gray-300 rounded-md"
                        />
                        <p className="text-xs text-gray-500 mt-1">For this prototype, please enter a mock score.</p>
                    </div>
                </div>
            </div>

            <button onClick={handleNext} className="btn-primary w-full shadow-lg text-xl py-4">
                Save & Continue to Cognitive Tests
            </button>
        </div>
    );
}
