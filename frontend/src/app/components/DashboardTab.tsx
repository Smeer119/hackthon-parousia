import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

export default function DashboardTab({ data, isDark }: { data: any, isDark: boolean }) {
    if (!data || !data.metrics) return null;

    const rfcMetric = data.metrics.find((m: any) => m.model === 'Random Forest');
    const lrMetric = data.metrics.find((m: any) => m.model === 'Logistic Regression');
    const xgbMetric = data.metrics.find((m: any) => m.model === 'XGBoost');

    const bestAcc = Math.max(rfcMetric?.accuracy || 0, lrMetric?.accuracy || 0, xgbMetric?.accuracy || 0);
    const bestModel = [rfcMetric, lrMetric, xgbMetric].find(m => m?.accuracy === bestAcc)?.model || 'Random Forest';

    const survivalData = [
        { name: 'Survived', value: 342, color: '#10b981' },
        { name: 'Did Not Survive', value: 549, color: '#f43f5e' }
    ];

    return (
        <div className="space-y-6">
            {/* Hero Section */}
            <div className={`p-8 rounded-2xl ${isDark ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'} border shadow-sm`}>
                <div className="max-w-3xl">
                    <h2 className="text-3xl font-bold mb-4">Titanic Survival Predictor</h2>
                    <p className={`text-lg leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                        Explore the machine learning pipeline that predicts passenger survival based on factors like class, sex, and fare.
                        This interactive dashboard showcases a complete data science workflow from raw data to a live prediction endpoint.
                    </p>
                </div>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className={`p-6 rounded-2xl ${isDark ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'} border shadow-sm flex flex-col items-center justify-center text-blue-500`}>
                    <div className="text-sm font-medium uppercase tracking-wider mb-2">Total Passengers</div>
                    <div className="text-5xl font-black tabular-nums">891</div>
                </div>

                <div className={`p-6 rounded-2xl ${isDark ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'} border shadow-sm flex flex-col items-center justify-center`}>
                    <div className="text-sm font-medium uppercase tracking-wider mb-2 text-emerald-500">Survival Rate</div>
                    <div className="h-40 w-full mt-2 relative">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={survivalData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={50}
                                    outerRadius={70}
                                    paddingAngle={5}
                                    dataKey="value"
                                    stroke="none"
                                >
                                    {survivalData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={isDark ? { backgroundColor: '#1e293b', borderColor: '#334155' } : {}}
                                    itemStyle={{ color: isDark ? '#f8fafc' : '#0f172a' }}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                            <span className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>38%</span>
                        </div>
                    </div>
                </div>

                <div className={`p-6 rounded-2xl ${isDark ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'} border shadow-sm flex flex-col items-center justify-center text-purple-500`}>
                    <div className="text-sm font-medium uppercase tracking-wider mb-2">Models Trained</div>
                    <div className="text-5xl font-black tabular-nums">{data.metrics.length}</div>
                    <div className="mt-4 text-sm font-medium bg-purple-500/10 px-3 py-1 rounded-full text-purple-600 dark:text-purple-400">
                        {bestModel} accuracy: {(bestAcc * 100).toFixed(1)}%
                    </div>
                </div>
            </div>
        </div>
    );
}
