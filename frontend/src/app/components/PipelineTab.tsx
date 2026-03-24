import React from 'react';

export default function PipelineTab({ isDark }: { isDark: boolean }) {
    const steps = [
        {
            id: 1,
            name: "Load & Inspect",
            desc: "Loading raw `titanic.csv` into memory. The file contains 891 rows by 12 columns. We identify missing values in Age, Cabin, and Embarked features.",
            code: "df = pd.read_csv('titanic.csv')\nprint(df.isnull().sum())"
        },
        {
            id: 2,
            name: "Data Cleaning",
            desc: "Impute missing Agesh with a median based on Pclass and Sex groupings. Embarked filled with 'S'. Drop the noisy Cabin and Ticket columns.",
            code: "df['Age'].fillna(df.groupby(['Pclass','Sex'])['Age'].transform('median'))\ndf['Embarked'].fillna('S')\ndf.drop(columns=['Cabin', 'Ticket'], inplace=True)"
        },
        {
            id: 3,
            name: "Feature Engineering",
            desc: "Extract social 'Title' from the Name string. Combine SibSp and Parch to compute 'FamilySize' and binary 'IsAlone'. Quantile binning for Fare and Age.",
            code: "df['Title'] = df['Name'].str.extract(r' ([A-Za-z]+)\\.')\ndf['FamilySize'] = df['SibSp'] + df['Parch'] + 1\ndf['IsAlone'] = (df['FamilySize'] == 1).astype(int)\ndf['AgeBand'] = pd.cut(df['Age'], bins=5)\ndf['FareBand'] = pd.qcut(df['Fare'], q=4)"
        },
        {
            id: 4,
            name: "Encoding & Scaling",
            desc: "Convert categorical strings into numerics. Label-encode Sex (male=1, female=0) and One-Hot-Encode Embarked and Title. Scale features to 0 mean, unit variance.",
            code: "df['Sex'] = LabelEncoder().fit_transform(df['Sex'])\ndf = pd.get_dummies(df, columns=['Embarked', 'Title'])\nscaler = StandardScaler().fit(X_train)"
        },
        {
            id: 5,
            name: "Model Training",
            desc: "Split 80/20 train/test. Train Random Forest (100 trees), Logistic Regression, and XGBoost with learning_rate=0.05 and early stopping.",
            code: "X_train, X_test, y_train, y_test = train_test_split(X, y)\nrf = RandomForestClassifier(n_estimators=100)\nrf.fit(X_train_scaled, y_train)"
        }
    ];

    const bgColor = isDark ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200';
    const mutedText = isDark ? 'text-slate-400' : 'text-slate-500';

    return (
        <div className={`p-8 rounded-2xl border shadow-sm ${bgColor}`}>
            <h3 className="text-2xl font-bold mb-8">Data Science Pipeline Architecture</h3>

            <div className="relative border-l-2 border-slate-200 dark:border-slate-700 ml-4 space-y-12 pb-4">
                {steps.map((step, idx) => (
                    <div key={step.id} className="relative pl-10">
                        {/* Timeline Dot */}
                        <div className={`absolute -left-[17px] top-1 w-8 h-8 rounded-full border-4 flex items-center justify-center font-bold text-sm
              ${isDark ? 'bg-slate-900 border-blue-500 text-blue-400' : 'bg-white border-blue-600 text-blue-600'}`}>
                            {step.id}
                        </div>

                        <div className="mb-2 flex items-center justify-between">
                            <h4 className="text-xl font-bold">{step.name}</h4>
                            <span className={`text-xs px-2 py-1 rounded bg-slate-100 dark:bg-slate-700 ${mutedText} font-mono hidden sm:inline-block`}>Step 0{idx + 1}</span>
                        </div>

                        <p className={`mb-4 leading-relaxed ${mutedText}`}>{step.desc}</p>

                        {/* Code Snippet Box */}
                        <div className={`p-4 rounded-lg font-mono text-sm overflow-x-auto ${isDark ? 'bg-slate-900 text-slate-300' : 'bg-slate-50 border text-slate-800'}`}>
                            <pre><code>{step.code}</code></pre>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
