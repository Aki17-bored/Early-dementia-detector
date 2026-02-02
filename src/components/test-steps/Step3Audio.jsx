import React, { useState, useEffect, useRef } from 'react';
import { useTest } from '../../context/TestContext';
import { Mic, ArrowRight, Activity } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

// Simple list of animals for matching (expand as needed)
const ANIMAL_LIST = new Set([
    "dog", "cat", "elephant", "lion", "tiger", "bear", "wolf", "fox", "rabbit", "deer",
    "mouse", "rat", "horse", "cow", "pig", "sheep", "goat", "chicken", "duck", "goose",
    "monkey", "ape", "gorilla", "chimpanzee", "giraffe", "zebra", "hippo", "rhino", "camel",
    "llama", "kangaroo", "koala", "panda", "sloth", "otter", "beaver", "seal", "walrus",
    "dolphin", "whale", "shark", "fish", "bird", "eagle", "hawk", "owl", "penguin", "frog",
    "snake", "lizard", "turtle", "crocodile", "alligator", "spider", "ant", "bee", "butterfly"
]);

export default function Step3Audio() {
    const { updateAudio, updateCognitive } = useTest();
    const navigate = useNavigate();

    const [phase, setPhase] = useState('intro'); // intro, recording, done, prospective
    const [timeLeft, setTimeLeft] = useState(60);
    const [pizzaClicked, setPizzaClicked] = useState(false);

    // Voice Analysis State
    const [isRecording, setIsRecording] = useState(false);
    const [transcript, setTranscript] = useState('');
    const [animalCount, setAnimalCount] = useState(0);
    const recognitionRef = useRef(null);

    // Initialize Speech Recognition
    useEffect(() => {
        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            recognitionRef.current = new SpeechRecognition();
            recognitionRef.current.continuous = true;
            recognitionRef.current.interimResults = true;
            recognitionRef.current.lang = 'en-US';

            recognitionRef.current.onresult = (event) => {
                let finalTranscript = '';
                for (let i = event.resultIndex; i < event.results.length; ++i) {
                    if (event.results[i].isFinal) {
                        finalTranscript += event.results[i][0].transcript + ' ';
                    }
                }
                if (finalTranscript) {
                    setTranscript(prev => {
                        const newText = prev + finalTranscript;
                        analyzeText(newText);
                        return newText;
                    });
                }
            };

            recognitionRef.current.onerror = (event) => {
                console.error("Speech recognition error", event.error);
            };
        } else {
            console.warn("Web Speech API not supported in this browser.");
        }
    }, []);

    const analyzeText = (text) => {
        const words = text.toLowerCase().split(/\s+/).map(w => w.replace(/[.,]/g, ''));
        const uniqueAnimals = new Set(words.filter(w => ANIMAL_LIST.has(w)));
        setAnimalCount(uniqueAnimals.size);
    };

    // Recording Timer
    useEffect(() => {
        if (phase === 'recording' && timeLeft > 0) {
            const timer = setInterval(() => setTimeLeft(t => t - 1), 1000);
            return () => clearInterval(timer);
        } else if (phase === 'recording' && timeLeft === 0) {
            stopRecording();
        }
    }, [phase, timeLeft]);

    const startRecording = () => {
        setPhase('recording');
        setIsRecording(true);
        setTranscript('');
        setAnimalCount(0);
        if (recognitionRef.current) {
            try {
                recognitionRef.current.start();
            } catch (e) {
                console.error("Error starting recognition:", e);
            }
        }
    };

    const stopRecording = () => {
        if (recognitionRef.current) {
            recognitionRef.current.stop();
        }
        setIsRecording(false);
        setPhase('done');
    };

    const finishRecordingStep = () => {
        updateAudio('animalCount', animalCount);
        setPhase('prospective');
    };

    const handlePizzaClick = () => {
        setPizzaClicked(true);
        updateAudio('prospectiveSuccess', true);
    };

    const finishTest = () => {
        navigate('/results');
    };

    return (
        <div className="max-w-3xl mx-auto space-y-8 animate-fade-in pb-20">
            <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-gray-900">Step 3: Voice Analysis</h2>
            </div>

            {phase !== 'prospective' && (
                <div className="card text-center p-8">
                    <h3 className="text-xl font-bold mb-4">Animal Fluency Task</h3>
                    <p className="text-gray-600 mb-8 max-w-lg mx-auto">
                        When you press record, name as many different animals as you can think of in one minute.
                    </p>

                    {phase === 'intro' && (
                        <div className="space-y-4">
                            <button onClick={startRecording} className="btn-primary rounded-full w-24 h-24 flex items-center justify-center mx-auto shadow-xl hover:scale-105 transition-transform">
                                <Mic className="h-10 w-10" />
                            </button>
                            <p className="text-sm text-gray-500">Click microphone to start</p>
                        </div>
                    )}

                    {phase === 'recording' && (
                        <div className="space-y-6">
                            <div className="animate-pulse w-24 h-24 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto border-4 border-red-50 relative">
                                <span className="text-2xl font-bold">{timeLeft}s</span>
                                <div className="absolute -bottom-2 w-full flex justify-center">
                                    <Activity className="h-6 w-6 animate-bounce" />
                                </div>
                            </div>

                            <div>
                                <p className="text-sm text-gray-400 mb-2">Listening...</p>
                                <div className="h-24 overflow-y-auto bg-gray-50 p-4 rounded-lg border border-gray-200 text-left text-gray-600 italic">
                                    "{transcript || "Start speaking..."}"
                                </div>
                            </div>

                            <button onClick={stopRecording} className="text-gray-500 underline">Stop Early</button>
                        </div>
                    )}

                    {phase === 'done' && (
                        <div className="space-y-6">
                            <div className="text-green-600 text-xl font-bold">Recording Complete!</div>

                            <div className="bg-blue-50 p-4 rounded-lg inline-block text-left">
                                <p className="text-sm text-gray-500 mb-1">Analysis Result:</p>
                                <p className="text-2xl font-bold text-medical-blue">{animalCount} <span className="text-lg font-normal text-gray-600">unique animals identified</span></p>
                            </div>

                            <button onClick={finishRecordingStep} className="btn-primary w-full max-w-xs mx-auto">
                                Next Task <ArrowRight className="inline ml-2" />
                            </button>
                        </div>
                    )}
                </div>
            )}

            {/* Prospective Memory Trigger */}
            {phase === 'prospective' && (
                <div className="card p-8 bg-orange-50 border-orange-200">
                    <h3 className="text-xl font-bold text-center mb-6">Final Verification</h3>
                    <p className="text-center text-gray-600 mb-8">Thank you for completing the assessment. Please confirm your submission.</p>

                    <div className="flex flex-col items-center gap-6">
                        {/* The "Pizza" Trigger Image */}
                        <div className="w-64 h-48 bg-white rounded-lg shadow-md flex items-center justify-center border border-gray-200 overflow-hidden relative group">
                            <span className="text-6xl">🍕</span>
                            <p className="absolute bottom-2 text-xs text-gray-400">Image: Pizza slice</p>
                        </div>

                        <div className="flex gap-4 w-full justify-center">
                            <button onClick={finishTest} className="btn-primary w-1/2">
                                Submit Results
                            </button>

                            {/* The Target Button */}
                            <button
                                onClick={handlePizzaClick}
                                className={`px-6 py-3 rounded-lg border-2 font-bold transition-all ${pizzaClicked
                                    ? 'bg-green-600 text-white border-green-600'
                                    : 'bg-white text-orange-600 border-orange-300 hover:bg-orange-50'
                                    }`}
                            >
                                {pizzaClicked ? "Noted!" : "Hungry"}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
