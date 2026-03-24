import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend, ResponsiveContainer, Cell } from 'recharts';

export default function ModelCompTab({ data, isDark }: { data: any, isDark: boolean }) {
    if (!data || !data.metrics) return null;

    const bgClass = isDark ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200';
    const textClass = isDark ? 'text-slate-300' : 'text-slate-600';
    const headingClass = isDark ? 'text-white' : 'text-slate-900';

    return (
        <div className="space-y-6">
            <div className={`p-6 rounded-2xl ${bgClass} border shadow-sm`}>
                <h3 className={`text-xl font-bold mb-4 ${headingClass}`}>Evaluation Metrics</h3>
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className={`border-b ${isDark ? 'border-slate-700 text-slate-400' : 'border-slate-200 text-slate-500'}`}>
                                <th className="py-3 px-4 font-semibold">Model</th>
                                <th className="py-3 px-4 font-semibold">Accuracy</th>
                                <th className="py-3 px-4 font-semibold">Precision</th>
                                <th className="py-3 px-4 font-semibold">Recall</th>
                                <th className="py-3 px-4 font-bold text-blue-500">F1-Score</th>
                                <th className="py-3 px-4 font-semibold">ROC-AUC</th>
                                <th className="py-3 px-4 font-semibold">5-Fold CV</th>
                            </tr>
                        </thead>
                        <tbody>
                            {data.metrics.map((m: any) => (
                                <tr key={m.model} className={`border-b last:border-0 ${isDark ? 'border-slate-700 hover:bg-slate-700/50' : 'border-slate-100 hover:bg-slate-50'}`}>
                                    <td className={`py-4 px-4 font-medium ${headingClass}`}>{m.model}</td>
                                    <td className="py-4 px-4">{(m.accuracy * 100).toFixed(1)}%</td>
                                    <td className="py-4 px-4">{(m.precision * 100).toFixed(1)}%</td>
                                    <td className="py-4 px-4">{(m.recall * 100).toFixed(1)}%</td>
                                    <td className="py-4 px-4 font-bold text-blue-500">{(m.f1 * 100).toFixed(1)}%</td>
                                    <td className="py-4 px-4">{(m.roc_auc).toFixed(3)}</td>
                                    <td className="py-4 px-4">
                                        <span className={`px-2 py-1 rounded text-xs font-medium ${isDark ? 'bg-slate-700 text-slate-300' : 'bg-slate-100 text-slate-600'}`}>
                                            {(m.cv_mean * 100).toFixed(1)}% ±{(m.cv_std * 100).toFixed(1)}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className={`p-6 rounded-2xl ${bgClass} border shadow-sm`}>
                    <h3 className={`text-lg font-bold mb-6 ${headingClass}`}>Top 10 Feature Importance (Random Forest)</h3>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart
                                data={data.metrics.find((m: any) => m.model === 'Random Forest')?.feature_importance || []}
                                layout="vertical"
                                margin={{ top: 5, right: 30, left: 40, bottom: 5 }}
                            >
                                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke={isDark ? '#334155' : '#e2e8f0'} />
                                <XAxis type="number" stroke={isDark ? '#94a3b8' : '#64748b'} />
                                <YAxis dataKey="feature" type="category" width={100} stroke={isDark ? '#94a3b8' : '#64748b'} fontSize={12} tickFormatter={(val) => val.length > 12 ? val.substr(0, 10) + '...' : val} />
                                <RechartsTooltip
                                    cursor={{ fill: isDark ? '#334155' : '#f1f5f9' }}
                                    contentStyle={isDark ? { backgroundColor: '#1e293b', borderColor: '#334155', color: '#f8fafc' } : {}}
                                    formatter={(value: number) => value.toFixed(4)}
                                />
                                <Bar dataKey="importance" fill="#3b82f6" radius={[0, 4, 4, 0]}>
                                    {
                                        (data.metrics.find((m: any) => m.model === 'Random Forest')?.feature_importance || []).map((entry: any, index: number) => (
                                            <Cell key={`cell-${index}`} fill={entry.importance > 0 ? '#3b82f6' : '#ef4444'} />
                                        ))
                                    }
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className={`p-6 rounded-2xl ${bgClass} border shadow-sm`}>
                    <h3 className={`text-lg font-bold mb-4 ${headingClass}`}>Confusion Matrices</h3>
                    <div className="space-y-6">
                        {data.metrics.map((m: any) => (
                            <div key={`cm-${m.model}`}>
                                <h4 className="text-sm font-semibold mb-2">{m.model}</h4>
                                <div className="flex items-center space-x-4 text-sm">
                                    <div className="grid grid-cols-2 gap-1 flex-1">
                                        <div className={`p-3 rounded text-center ${isDark ? 'bg-emerald-900/40 text-emerald-400' : 'bg-emerald-50 text-emerald-700'}`}>
                                            <div className="text-xs opacity-70">True Neg (Died)</div>
                                            <div className="font-bold text-lg">{m.confusion_matrix[0][0]}</div>
                                        </div>
                                        <div className={`p-3 rounded text-center ${isDark ? 'bg-rose-900/40 text-rose-400' : 'bg-rose-50 text-rose-700'}`}>
                                            <div className="text-xs opacity-70">False Pos</div>
                                            <div className="font-bold text-lg">{m.confusion_matrix[0][1]}</div>
                                        </div>
                                        <div className={`p-3 rounded text-center ${isDark ? 'bg-rose-900/40 text-rose-400' : 'bg-rose-50 text-rose-700'}`}>
                                            <div className="text-xs opacity-70">False Neg</div>
                                            <div className="font-bold text-lg">{m.confusion_matrix[1][0]}</div>
                                        </div>
                                        <div className={`p-3 rounded text-center ${isDark ? 'bg-emerald-900/40 text-emerald-400' : 'bg-emerald-50 text-emerald-700'}`}>
                                            <div className="text-xs opacity-70">True Pos (Survived)</div>
                                            <div className="font-bold text-lg">{m.confusion_matrix[1][1]}</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
