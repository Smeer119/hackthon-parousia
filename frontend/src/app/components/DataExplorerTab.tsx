import React from 'react';

export default function DataExplorerTab({ isDark }: { isDark: boolean }) {
    const bg = isDark ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200';
    const textMuted = isDark ? 'text-slate-400' : 'text-slate-500';

    return (
        <div className="space-y-6">
            <div className={`p-6 rounded-2xl border shadow-sm ${bg}`}>
                <h3 className="text-xl font-bold mb-4">Dataset Profile</h3>
                <p className={`mb-6 ${textMuted}`}>
                    A glimpse into the 891 training samples from the Titanic dataset.
                    The data explorer tool lets you view distributions, inspect null values, and correlate features.
                </p>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                    <div className={`p-4 rounded-lg ${isDark ? 'bg-slate-900' : 'bg-slate-50'}`}>
                        <div className="text-xs uppercase font-bold text-blue-500 mb-1">Total Rows</div>
                        <div className="text-2xl font-black tabular-nums">891</div>
                    </div>
                    <div className={`p-4 rounded-lg ${isDark ? 'bg-slate-900' : 'bg-slate-50'}`}>
                        <div className="text-xs uppercase font-bold text-blue-500 mb-1">Total Columns</div>
                        <div className="text-2xl font-black tabular-nums">12</div>
                    </div>
                    <div className={`p-4 rounded-lg border-l-4 border-amber-500 ${isDark ? 'bg-amber-900/10' : 'bg-amber-50'}`}>
                        <div className="text-xs uppercase font-bold text-amber-600 mb-1">Missing 'Age'</div>
                        <div className="text-2xl font-black tabular-nums">177 <span className="text-sm font-normal">(19.8%)</span></div>
                    </div>
                    <div className={`p-4 rounded-lg border-l-4 border-rose-500 ${isDark ? 'bg-rose-900/10' : 'bg-rose-50'}`}>
                        <div className="text-xs uppercase font-bold text-rose-600 mb-1">Missing 'Cabin'</div>
                        <div className="text-2xl font-black tabular-nums">687 <span className="text-sm font-normal">(77.1%)</span></div>
                    </div>
                </div>
            </div>

            <div className={`p-6 rounded-2xl border shadow-sm ${bg}`}>
                <h3 className="text-lg font-bold mb-4">Sample Raw Data Preview</h3>
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse whitespace-nowrap text-sm">
                        <thead>
                            <tr className={`border-b ${isDark ? 'border-slate-700 text-slate-400' : 'border-slate-200 text-slate-500'}`}>
                                <th className="py-2 px-3 font-semibold">PassId</th>
                                <th className="py-2 px-3 font-semibold text-emerald-500">Survived</th>
                                <th className="py-2 px-3 font-semibold">Pclass</th>
                                <th className="py-2 px-3 font-semibold">Name</th>
                                <th className="py-2 px-3 font-semibold">Sex</th>
                                <th className="py-2 px-3 font-semibold">Age</th>
                                <th className="py-2 px-3 font-semibold">SibSp</th>
                                <th className="py-2 px-3 font-semibold">Fare</th>
                            </tr>
                        </thead>
                        <tbody className="font-mono text-xs">
                            <tr className={`border-b ${isDark ? 'border-slate-700/50' : 'border-slate-100'}`}>
                                <td className="py-3 px-3">1</td><td className="py-3 px-3 text-rose-500">0</td><td className="py-3 px-3">3</td><td className="py-3 px-3 truncate max-w-[150px]">Braund, Mr. Owen Harris</td><td className="py-3 px-3">male</td><td className="py-3 px-3">22.0</td><td className="py-3 px-3">1</td><td className="py-3 px-3">7.2500</td>
                            </tr>
                            <tr className={`border-b ${isDark ? 'border-slate-700/50' : 'border-slate-100'}`}>
                                <td className="py-3 px-3">2</td><td className="py-3 px-3 text-emerald-500">1</td><td className="py-3 px-3">1</td><td className="py-3 px-3 truncate max-w-[150px]">Cumings, Mrs. John Bradley</td><td className="py-3 px-3">female</td><td className="py-3 px-3">38.0</td><td className="py-3 px-3">1</td><td className="py-3 px-3">71.2833</td>
                            </tr>
                            <tr className={`border-b ${isDark ? 'border-slate-700/50' : 'border-slate-100'}`}>
                                <td className="py-3 px-3">3</td><td className="py-3 px-3 text-emerald-500">1</td><td className="py-3 px-3">3</td><td className="py-3 px-3 truncate max-w-[150px]">Heikkinen, Miss. Laina</td><td className="py-3 px-3">female</td><td className="py-3 px-3">26.0</td><td className="py-3 px-3">0</td><td className="py-3 px-3">7.9250</td>
                            </tr>
                            <tr className={`border-b ${isDark ? 'border-slate-700/50' : 'border-slate-100'}`}>
                                <td className="py-3 px-3">4</td><td className="py-3 px-3 text-emerald-500">1</td><td className="py-3 px-3">1</td><td className="py-3 px-3 truncate max-w-[150px]">Futrelle, Mrs. Jacques Heath</td><td className="py-3 px-3">female</td><td className="py-3 px-3">35.0</td><td className="py-3 px-3">1</td><td className="py-3 px-3">53.1000</td>
                            </tr>
                            <tr className={`border-b ${isDark ? 'border-slate-700/50' : 'border-slate-100'}`}>
                                <td className="py-3 px-3">6</td><td className="py-3 px-3 text-rose-500">0</td><td className="py-3 px-3">3</td><td className="py-3 px-3 truncate max-w-[150px]">Moran, Mr. James</td><td className="py-3 px-3">male</td><td className="py-3 px-3 text-amber-500">NaN</td><td className="py-3 px-3">0</td><td className="py-3 px-3">8.4583</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
