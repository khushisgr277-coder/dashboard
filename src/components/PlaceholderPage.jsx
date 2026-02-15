import React from 'react';

const PlaceholderPage = ({ title }) => (
    <div className="flex flex-col items-center justify-center h-full min-h-[50vh] animate-in fade-in duration-500">
        <h1 className="text-3xl font-bold text-slate-800 dark:text-white mb-4">{title}</h1>
        <p className="text-slate-500 dark:text-slate-400 text-center max-w-md">
            This page is currently under development. Navigate back to <span className="font-semibold text-primary-600">Dashboard</span> to see the main features.
        </p>
        <button
            onClick={() => alert(`Start working on ${title}!`)}
            className="mt-8 px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-medium shadow-lg shadow-primary-500/30 transition transform hover:-translate-y-1 active:scale-95"
        >
            Explore {title}
        </button>
    </div>
);

export default PlaceholderPage;
