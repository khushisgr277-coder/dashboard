import React from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

const Card = ({ title, value, icon, trend, trendValue, color, description }) => (
    <div
        onClick={() => alert(`Showing details for: ${title}`)}
        className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group cursor-pointer"
    >
        <div className="flex justify-between items-start">
            <div className="space-y-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors duration-300 ${color.bg} dark:bg-opacity-20 ${color.text}`}>
                    {icon}
                </div>
                <div>
                    <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-1 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">{value}</h3>
                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{title}</p>
                </div>
            </div>

            <div className={`flex flex-col items-end`}>
                <div className={`flex items-center px-2 py-1 rounded-full text-xs font-bold ${trend === 'up' ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400' : 'bg-rose-50 text-rose-600 dark:bg-rose-900/30 dark:text-rose-400'}`}>
                    {trend === 'up' ? <ArrowUpRight size={14} className="mr-1" /> : <ArrowDownRight size={14} className="mr-1" />}
                    {trendValue}
                </div>
                <span className="text-xs text-slate-400 dark:text-slate-500 mt-2 text-right">{description}</span>
            </div>
        </div>
    </div>
);

const DashboardCards = ({ cards }) => {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {cards.map((card, index) => (
                <Card key={index} {...card} />
            ))}
        </div>
    );
};

export default DashboardCards;
