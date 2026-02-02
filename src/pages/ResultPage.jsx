import React from 'react';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Legend } from 'recharts';
import { Download, AlertTriangle, CheckCircle, Info } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useTest } from '../context/TestContext';

export default function ResultPage() {
    const { testState, resetTest } = useTest();
    const navigate = useNavigate();

    // Deconstruct state for readability
    const { intake, cognitive, audio } = testState || {};

    // Calculate Scores (Mock logic based on available state)
    // 1. Memory: Recall (3 words = 100%) + Prospective (Bonus)
    const recallScore = ((cognitive?.memoryRecall || 0) / 3) * 100;
    const prospectiveBonus = audio?.prospectiveSuccess ? 100 : 0;
    const memoryScore = Math.min(100, (recallScore + prospectiveBonus) / 2);

    // 2. Language: Animal Fluency (Goal > 15)
    const languageScore = Math.min(100, ((audio?.animalCount || 0) / 15) * 100);

    // 3. Executive: AD8 Inverse + Trail Making (Mocked Trail)
    const executiveScore = Math.max(0, 100 - ((intake?.ad8Score || 0) * 12.5));

    // 4. Attention: Mocked (Default to 75 if no data)
    const attentionScore = cognitive?.stroopTime ? 80 : 75;

    // 5. Visuospatial: Mocked (Default to 85)
    const visuospatialScore = 85;

    const data = [
        { subject: 'Memory', A: Math.round(memoryScore), fullMark: 100 },
        { subject: 'Language', A: Math.round(languageScore), fullMark: 100 },
        { subject: 'Executive', A: Math.round(executiveScore), fullMark: 100 },
        { subject: 'Attention', A: Math.round(attentionScore), fullMark: 100 },
        { subject: 'Visuospatial', A: Math.round(visuospatialScore), fullMark: 100 },
    ];

    // Determine Risk Logic
    let riskLevel = "Low";
    let riskColor = "text-green-600";
    let alertIcon = <CheckCircle className="h-6 w-6" />;

    const averageScore = (memoryScore + languageScore + executiveScore + attentionScore + visuospatialScore) / 5;

    if (averageScore < 60 || intake?.ad8Score >= 2) {
        riskLevel = "High";
        riskColor = "text-muted-red";
        alertIcon = <AlertTriangle className="h-6 w-6" />;
    } else if (averageScore < 80) {
        riskLevel = "Moderate";
        riskColor = "text-alert-amber";
        alertIcon = <AlertTriangle className="h-6 w-6" />;
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="mb-10 text-center">
                <h1 className="text-4xl font-bold mb-4">Assessment Results</h1>
                <p className="text-xl text-gray-600">Detailed cognitive profile analysis based on recent activities.</p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
                {/* Chart Section */}
                <div className="card flex flex-col items-center justify-center min-h-[400px]">
                    <h3 className="text-2xl font-semibold mb-6 text-center text-gray-800">Cognitive Domain Radar</h3>
                    <div className="w-full h-[350px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
                                <PolarGrid stroke="#e5e7eb" />
                                <PolarAngleAxis dataKey="subject" tick={{ fill: '#374151', fontSize: 14, fontWeight: 500 }} />
                                <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#9ca3af" />
                                <Radar
                                    name="Current Score"
                                    dataKey="A"
                                    stroke="#0F4C75"
                                    strokeWidth={3}
                                    fill="#3282B8"
                                    fillOpacity={0.5}
                                />
                                <Legend iconType="circle" />
                            </RadarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Summary & History Section */}
                <div className="space-y-8">
                    {/* Summary Card */}
                    <div className={`card border-l-8 ${riskLevel === 'High' ? 'border-l-muted-red' : riskLevel === 'Moderate' ? 'border-l-alert-amber' : 'border-l-green-500'}`}>
                        <div className="flex items-start justify-between">
                            <div>
                                <h2 className="text-2xl font-bold text-gray-900 mb-2">Summary</h2>
                                <div className="flex items-center gap-3 mb-4">
                                    <span className="text-lg text-gray-600">Risk Level:</span>
                                    <span className={`text-2xl font-bold ${riskColor} flex items-center gap-2`}>
                                        {alertIcon} {riskLevel}
                                    </span>
                                </div>
                                <p className="text-gray-700 leading-relaxed">
                                    Based on the active tasks and AD8 caregiver screener, the profile suggests
                                    <strong> {riskLevel} risk</strong>.
                                    {languageScore < 60 && " Language fluency appears lower than expected."}
                                    {memoryScore < 60 && " Short-term memory recall showed some gaps."}
                                    {riskLevel === 'Low' && " Cognitive functions appear to be within healthy ranges."}
                                </p>
                            </div>
                        </div>
                        <div className="mt-8">
                            <button className="btn-primary w-full flex items-center justify-center gap-3">
                                <Download className="h-5 w-5" /> Download Full Report (PDF)
                            </button>
                            <button
                                onClick={() => {
                                    if (resetTest) resetTest();
                                    navigate('/test');
                                }}
                                className="mt-4 w-full bg-white text-medical-blue border-2 border-medical-blue px-6 py-3 rounded-lg text-lg font-medium hover:bg-blue-50 transition-colors shadow-md flex items-center justify-center gap-3"
                            >
                                🔄 Retake Assessment
                            </button>
                        </div>
                    </div>

                    {/* History Table */}
                    <div className="card">
                        <h3 className="text-xl font-bold text-gray-900 mb-4">Previous Assessments</h3>
                        <div className="overflow-hidden border border-gray-200 rounded-lg">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Date</th>
                                        <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Risk Score</th>
                                        <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    <tr>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Oct 12, 2025</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Low</td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                                                Stable
                                            </span>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
