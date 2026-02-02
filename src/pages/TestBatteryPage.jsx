import React from 'react';
import { useTest, TestProvider } from '../context/TestContext';
import Step1Intake from '../components/test-steps/Step1Intake';
import Step2Cognitive from '../components/test-steps/Step2Cognitive';
import Step3Audio from '../components/test-steps/Step3Audio';

function TestBatteryContent() {
    const { testState } = useTest();
    const step = testState.step;

    return (
        <div className="min-h-screen bg-off-white py-12 px-4 sm:px-6 lg:px-8">
            {/* Progress Bar */}
            <div className="max-w-4xl mx-auto mb-10">
                <div className="relative pt-1">
                    <div className="flex mb-2 items-center justify-between">
                        <div>
                            <span className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-blue-600 bg-blue-200">
                                Assessment Progress
                            </span>
                        </div>
                        <div className="text-right">
                            <span className="text-xs font-semibold inline-block text-blue-600">
                                Step {step} of 3
                            </span>
                        </div>
                    </div>
                    <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-blue-100">
                        <div style={{ width: `${(step / 3) * 100}%` }} className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-medical-blue transition-all duration-500"></div>
                    </div>
                </div>
            </div>

            {step === 1 && <Step1Intake />}
            {step === 2 && <Step2Cognitive />}
            {step === 3 && <Step3Audio />}
        </div>
    );
}

// Wrapper was moved to App.jsx for global state access in Results
export default function TestBatteryPage() {
    return <TestBatteryContent />;
}
