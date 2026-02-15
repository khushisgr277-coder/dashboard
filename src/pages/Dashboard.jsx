import React, { useState } from 'react';
import DashboardCards from '../components/DashboardCards';
import Charts from '../components/Charts';
import Table from '../components/Table';
import RecentActivity from '../components/RecentActivity';
import { Users, DollarSign, ShoppingBag, TrendingUp } from 'lucide-react';

const Dashboard = () => {
    // Dynamic data stored in state as requested
    const [stats, setStats] = useState([
        {
            title: 'Total Users',
            value: '24,512',
            icon: <Users size={24} />,
            trend: 'up',
            trendValue: '+12.5%',
            color: { bg: 'bg-blue-50', text: 'text-blue-600' },
            description: "vs. last month"
        },
        {
            title: 'Total Revenue',
            value: '$45,820',
            icon: <DollarSign size={24} />,
            trend: 'up',
            trendValue: '+8.2%',
            color: { bg: 'bg-emerald-50', text: 'text-emerald-600' },
            description: "vs. last month"
        },
        {
            title: 'Total Orders',
            value: '1,245',
            icon: <ShoppingBag size={24} />,
            trend: 'down',
            trendValue: '-2.4%',
            color: { bg: 'bg-amber-50', text: 'text-amber-600' },
            description: "vs. last month"
        },
        {
            title: 'Growth Rate',
            value: '18.2%',
            icon: <TrendingUp size={24} />,
            trend: 'up',
            trendValue: '+4.3%',
            color: { bg: 'bg-indigo-50', text: 'text-indigo-600' },
            description: "vs. last month"
        }
    ]);

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            {/* Header Section */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-extrabold text-slate-800 dark:text-white tracking-tight">Dashboard Overview</h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-1">Monitor your key metrics and recent activity.</p>
                </div>
                <div className="flex gap-3">
                    <button onClick={() => alert("Export functionality triggered!")} className="px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-medium text-slate-600 dark:text-slate-300 shadow-sm hover:bg-slate-50 dark:hover:bg-slate-700 transition active:scale-95">
                        Export Data
                    </button>
                    <button onClick={() => alert("Create Report modal opened!")} className="px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg text-sm font-medium shadow-sm shadow-primary-500/30 transition active:scale-95">
                        Create New Report
                    </button>
                </div>
            </div>

            {/* Summary Cards with State Data */}
            <DashboardCards cards={stats} />

            {/* Interactive Charts */}
            <Charts />

            {/* Data Table & Activity Feed */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                <div className="xl:col-span-2 space-y-6">
                    <Table />
                </div>
                <div className="xl:col-span-1 space-y-6">
                    <RecentActivity />
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
