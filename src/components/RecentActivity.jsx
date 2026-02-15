import React from 'react';
import { Bell, UserPlus, FileText, CheckCircle, AlertTriangle } from 'lucide-react';

const RecentActivity = () => {
    const activities = [
        {
            id: 1,
            title: 'New User Registered',
            description: 'Sarah Johnson created a new account.',
            time: '5 min ago',
            icon: <UserPlus size={16} />,
            color: 'bg-indigo-100 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400'
        },
        {
            id: 2,
            title: 'Project Update',
            description: 'Redesign task completed by Dev Team.',
            time: '2 hrs ago',
            icon: <CheckCircle size={16} />,
            color: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400'
        },
        {
            id: 3,
            title: 'New Invoice Generated',
            description: 'Invoice #4521 sent to Client X.',
            time: '5 hrs ago',
            icon: <FileText size={16} />,
            color: 'bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400'
        },
        {
            id: 4,
            title: 'System Alert',
            description: 'Server backup completed successfully.',
            time: '1 day ago',
            icon: <Bell size={16} />,
            color: 'bg-rose-100 text-rose-600 dark:bg-rose-900/30 dark:text-rose-400'
        },
        {
            id: 5,
            title: 'High Usage Warn',
            description: 'CPU usage exceeded 80% on Server 2.',
            time: '2 days ago',
            icon: <AlertTriangle size={16} />,
            color: 'bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400'
        }
    ];

    return (
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 p-6 h-full flex flex-col">
            <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-6">Activity Feed</h3>
            <div className="space-y-6 flex-1 overflow-y-auto max-h-[400px] custom-scrollbar pr-2">
                {activities.map((activity, index) => (
                    <div key={activity.id} className="relative flex gap-4 cursor-default group">
                        {/* Vertical Line */}
                        {index !== activities.length - 1 && (
                            <div className="absolute left-4 top-10 bottom-[-24px] w-0.5 bg-slate-100 dark:bg-slate-700 group-hover:bg-slate-200 dark:group-hover:bg-slate-600 transition-colors"></div>
                        )}

                        <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${activity.color} z-10 ring-4 ring-white dark:ring-slate-800 transition-colors`}>
                            {activity.icon}
                        </div>
                        <div className="flex-1 pt-1">
                            <div className="flex justify-between items-start">
                                <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-200 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">{activity.title}</h4>
                                <span className="text-xs text-slate-400 dark:text-slate-500 whitespace-nowrap ml-2">{activity.time}</span>
                            </div>
                            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">{activity.description}</p>
                        </div>
                    </div>
                ))}
            </div>
            <button className="w-full mt-6 py-2.5 text-sm font-medium text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-700 hover:bg-slate-100 dark:hover:bg-slate-600 rounded-lg transition-colors border border-transparent dark:border-slate-600">
                View All Activity
            </button>
        </div>
    );
};

export default RecentActivity;
