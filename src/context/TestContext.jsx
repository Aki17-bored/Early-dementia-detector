import React, { createContext, useState, useContext } from 'react';

const TestContext = createContext();

const INITIAL_STATE = {
    step: 1, // 1: Intake, 2: Cognitive, 3: Audio
    subStep: 0, // For multipage cognitive tests

    // Intake Data
    intake: {
        ad8Score: 0,
        gdsScore: 0,
        biomarkers: { smellLoss: false, sleepIssues: false }
    },

    // Cognitive Performance
    cognitive: {
        prospectiveSetup: false, // Has user seen instructions?
        orientationScore: 0, // 0-1
        memoryRecall: [], // Words recalled
        stroopTime: null, // ms
        trailMakingErrors: 0
    },

    // Audio / Final
    audio: {
        animalCount: 0, // Mocked for now
        prospectiveSuccess: false // Did they click "Hungry"?
    }
};

export function TestProvider({ children }) {
    const [testState, setTestState] = useState(INITIAL_STATE);

    const updateIntake = (key, value) => {
        setTestState(prev => ({
            ...prev,
            intake: { ...prev.intake, [key]: value }
        }));
    };

    const updateCognitive = (key, value) => {
        setTestState(prev => ({
            ...prev,
            cognitive: { ...prev.cognitive, [key]: value }
        }));
    };

    const updateAudio = (key, value) => {
        setTestState(prev => ({
            ...prev,
            audio: { ...prev.audio, [key]: value }
        }));
    };

    const nextStep = () => setTestState(prev => ({ ...prev, step: prev.step + 1, subStep: 0 }));
    const setSubStep = (val) => setTestState(prev => ({ ...prev, subStep: val }));

    const resetTest = () => {
        setTestState(INITIAL_STATE);
    };

    return (
        <TestContext.Provider value={{
            testState,
            updateIntake,
            updateCognitive,
            updateAudio,
            nextStep,
            setSubStep,
            resetTest
        }}>
            {children}
        </TestContext.Provider>
    );
}

export function useTest() {
    return useContext(TestContext);
}
