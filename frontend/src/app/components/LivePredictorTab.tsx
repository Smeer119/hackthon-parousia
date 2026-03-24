import React, { useState } from 'react';

export default function LivePredictorTab({ isDark }: { isDark: boolean }) {
    const [formData, setFormData] = useState({
        Pclass: 3,
        Sex: 'male',
        Age: 25,
        SibSp: 0,
        Parch: 0,
        Fare: 15.0,
        Embarked: 'S'
    });

    const [predictions, setPredictions] = useState<any>(null);
    const [isLoading, setIsLoading] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: ['Pclass', 'Age', 'SibSp', 'Parch', 'Fare'].includes(name) ? Number(value) : value
        }));
    };

    const handlePredict = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            const res = await fetch('http://localhost:8000/api/predict', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            const data = await res.json();
            setPredictions(data.predictions);
        } catch (err) {
            console.error(err);
        }
        setIsLoading(false);
    };

    const setArchetype = (type: string) => {
        if (type === 'first-class-female') {
            setFormData({ Pclass: 1, Sex: 'female', Age: 38, SibSp: 1, Parch: 0, Fare: 71.0, Embarked: 'C' });
        } else if (type === 'crew-male') {
            setFormData({ Pclass: 3, Sex: 'male', Age: 22, SibSp: 0, Parch: 0, Fare: 7.25, Embarked: 'S' });
        } else if (type === 'child') {
            setFormData({ Pclass: 2, Sex: 'male', Age: 4, SibSp: 1, Parch: 1, Fare: 23.0, Embarked: 'S' });
        }
        setPredictions(null);
    };

    const inputClass = `w-full p-3 rounded-lg border ${isDark ? 'bg-slate-900 border-slate-700 text-slate-200' : 'bg-slate-50 border-slate-300 text-slate-900'} focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors`;
    const labelClass = `block mb-2 text-sm font-semibold ${isDark ? 'text-slate-400' : 'text-slate-600'}`;

    const renderGauge = (probability: number, modelName: string) => {
        const value = probability * 100;
        const rotation = (value / 100) * 180;

        let color = '#ef4444'; // red
        let statusText = 'DID NOT SURVIVE';
        if (value >= 40) { color = '#f59e0b'; statusText = 'UNCERTAIN'; }
        if (value >= 60) { color = '#10b981'; statusText = 'SURVIVED'; }

        return (
            <div className={`p-6 rounded-2xl border flex flex-col items-center justify-center ${isDark ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'} shadow-sm relative overflow-hidden`} key={modelName}>
                <div className="text-sm font-semibold mb-6 opacity-70">{modelName}</div>

                <div className="relative w-48 h-24 mb-4">
                    {/* Gauge Background (Arc) */}
                    <div className="absolute top-0 left-0 w-full h-full overflow-hidden rounded-t-[100px] bg-slate-200 dark:bg-slate-700"></div>

                    {/* Gauge Fill */}
                    <div
                        className="absolute top-0 left-0 w-full h-[200%] rounded-full origin-center transition-transform duration-1000 ease-out"
                        style={{
                            background: `conic-gradient(from 270deg, ${color} 0%, ${color} 50%, transparent 50%, transparent 100%)`,
                            transform: `rotate(${rotation}deg)`
                        }}
                    ></div>

                    {/* Inner Circle to create an Arc */}
                    <div className={`absolute top-4 left-4 w-40 h-40 ${isDark ? 'bg-slate-800' : 'bg-white'} rounded-full`}></div>

                    {/* Value Text inside gauge */}
                    <div className="absolute bottom-0 left-0 w-full text-center pb-2">
                        <span className="text-3xl font-black tabular-nums">{value.toFixed(1)}%</span>
                    </div>
                </div>

                <div className="text-xs font-bold tracking-widest mt-2" style={{ color }}>
                    {statusText}
                </div>
            </div>
        );
    };

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row gap-8">
                {/* Passenger Input Form */}
                <div className={`flex-1 p-6 lg:p-8 rounded-2xl border shadow-sm ${isDark ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'}`}>
                    <div className="mb-6">
                        <h3 className="text-xl font-bold mb-2">Configure Passenger Payload</h3>
                        <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Enter specific attributes to generate a survival prediction against all loaded ML models.</p>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-8">
                        <button type="button" onClick={() => setArchetype('first-class-female')} className={`px-3 py-1.5 text-xs font-medium rounded-full border transition-colors ${isDark ? 'bg-slate-700 border-slate-600 hover:bg-slate-600' : 'bg-slate-100 border-slate-200 hover:bg-slate-200'}`}>Load: 1st Class Female</button>
                        <button type="button" onClick={() => setArchetype('crew-male')} className={`px-3 py-1.5 text-xs font-medium rounded-full border transition-colors ${isDark ? 'bg-slate-700 border-slate-600 hover:bg-slate-600' : 'bg-slate-100 border-slate-200 hover:bg-slate-200'}`}>Load: 3rd Class Male</button>
                        <button type="button" onClick={() => setArchetype('child')} className={`px-3 py-1.5 text-xs font-medium rounded-full border transition-colors ${isDark ? 'bg-slate-700 border-slate-600 hover:bg-slate-600' : 'bg-slate-100 border-slate-200 hover:bg-slate-200'}`}>Load: 2nd Class Child</button>
                    </div>

                    <form onSubmit={handlePredict} className="space-y-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div>
                                <label className={labelClass}>Ticket Class</label>
                                <select name="Pclass" value={formData.Pclass} onChange={handleChange} className={inputClass}>
                                    <option value={1}>1st Class (Upper)</option>
                                    <option value={2}>2nd Class (Middle)</option>
                                    <option value={3}>3rd Class (Lower)</option>
                                </select>
                            </div>
                            <div>
                                <label className={labelClass}>Sex</label>
                                <select name="Sex" value={formData.Sex} onChange={handleChange} className={inputClass}>
                                    <option value="male">Male</option>
                                    <option value="female">Female</option>
                                </select>
                            </div>
                            <div>
                                <label className={labelClass}>Age (Years)</label>
                                <input type="number" step="0.5" min="0" max="100" name="Age" value={formData.Age} onChange={handleChange} className={inputClass} />
                            </div>
                            <div>
                                <label className={labelClass}>Fare Price (£)</label>
                                <input type="number" step="0.01" min="0" name="Fare" value={formData.Fare} onChange={handleChange} className={inputClass} />
                            </div>
                            <div>
                                <label className={labelClass}>Siblings/Spouses</label>
                                <input type="number" min="0" max="10" name="SibSp" value={formData.SibSp} onChange={handleChange} className={inputClass} />
                            </div>
                            <div>
                                <label className={labelClass}>Parents/Children</label>
                                <input type="number" min="0" max="10" name="Parch" value={formData.Parch} onChange={handleChange} className={inputClass} />
                            </div>
                            <div className="sm:col-span-2 text-center mt-2">
                                <label className={labelClass}>Port of Embarkation</label>
                                <div className="flex justify-center flex-wrap gap-4 mt-2">
                                    <label className="flex items-center space-x-2 cursor-pointer">
                                        <input type="radio" name="Embarked" value="C" checked={formData.Embarked === 'C'} onChange={handleChange} className="w-5 h-5 text-blue-600" />
                                        <span>Cherbourg</span>
                                    </label>
                                    <label className="flex items-center space-x-2 cursor-pointer">
                                        <input type="radio" name="Embarked" value="Q" checked={formData.Embarked === 'Q'} onChange={handleChange} className="w-5 h-5 text-blue-600" />
                                        <span>Queenstown</span>
                                    </label>
                                    <label className="flex items-center space-x-2 cursor-pointer">
                                        <input type="radio" name="Embarked" value="S" checked={formData.Embarked === 'S'} onChange={handleChange} className="w-5 h-5 text-blue-600" />
                                        <span>Southampton</span>
                                    </label>
                                </div>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className={`w-full py-4 rounded-xl font-bold text-lg text-white transition-all transform hover:scale-[1.02] active:scale-95 flex items-center justify-center space-x-2
                ${isLoading ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-500/30'}`}
                        >
                            {isLoading ? (
                                <>
                                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                    <span>Calculating Array...</span>
                                </>
                            ) : (
                                <span>Predict Survival Vector</span>
                            )}
                        </button>
                    </form>
                </div>

                {/* Prediction Gauges */}
                <div className="flex-1 space-y-6">
                    <div className="mb-4">
                        <h3 className="text-xl font-bold mb-2">Real-time Telemetry</h3>
                        <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Submit the payload to inject metrics to the visualizer below.</p>
                    </div>

                    {predictions ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-4">
                            {Object.entries(predictions).map(([model, prob]: [string, any]) => renderGauge(prob, model))}
                        </div>
                    ) : (
                        <div className={`h-64 flex flex-col items-center justify-center rounded-2xl border border-dashed ${isDark ? 'border-slate-700 bg-slate-800/50 text-slate-500' : 'border-slate-300 bg-slate-50 text-slate-400'}`}>
                            <div className="w-16 h-16 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center mb-4">
                                <div className="w-8 h-8 rounded-full bg-slate-300 dark:bg-slate-600 animate-pulse"></div>
                            </div>
                            <p>Awaiting Prediction Input Payload</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
