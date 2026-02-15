import React from 'react';
import {
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    BarChart, Bar, Legend, PieChart, Pie, Cell
} from 'recharts';

const lineData = [
    { name: 'Mon', revenue: 4000, orders: 2400 },
    { name: 'Tue', revenue: 3000, orders: 1398 },
    { name: 'Wed', revenue: 2000, orders: 9800 },
    { name: 'Thu', revenue: 2780, orders: 3908 },
    { name: 'Fri', revenue: 1890, orders: 4800 },
    { name: 'Sat', revenue: 2390, orders: 3800 },
    { name: 'Sun', revenue: 3490, orders: 4300 },
];

const barData = [
    { name: 'Jan', active: 4000, new: 2400 },
    { name: 'Feb', active: 3000, new: 1398 },
    { name: 'Mar', active: 2000, new: 5800 },
    { name: 'Apr', active: 2780, new: 3908 },
];

const pieData = [
    { name: 'Mobile', value: 400 },
    { name: 'Desktop', value: 300 },
    { name: 'Tablet', value: 300 },
    { name: 'Other', value: 200 },
];

const COLORS = ['#0ea5e9', '#10b981', '#f59e0b', '#6366f1'];

const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-white dark:bg-slate-800 p-4 border border-slate-100 dark:border-slate-700 rounded-xl shadow-lg animate-in fade-in zoom-in-95 duration-200">
                <p className="font-bold text-slate-700 dark:text-slate-200 mb-2">{label}</p>
                {payload.map((entry, index) => (
                    <p key={index} className="text-sm font-medium" style={{ color: entry.color }}>
                        {entry.name}: <span className="font-bold">{entry.value}</span>
                    </p>
                ))}
            </div>
        );
    }
    return null;
};

const Charts = () => {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {/* Main Line Chart - Spans 2 cols on XL */}
            <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 xl:col-span-2 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-lg font-bold text-slate-800 dark:text-white">Revenue Analysis</h3>
                    <select
                        onChange={(e) => alert(`Filter changed to: ${e.target.value}`)}
                        className="bg-slate-50 dark:bg-slate-700 border-none text-xs rounded-lg px-2 py-1 text-slate-500 dark:text-slate-300 focus:ring-2 focus:ring-primary-500 outline-none cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-600 transition"
                    >
                        <option>Last 7 Days</option>
                        <option>Last 30 Days</option>
                        <option>This Year</option>
                    </select>
                </div>
                <div className="h-80 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={lineData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                            <CartesianGrid vertical={false} stroke="#e2e8f0" strokeDasharray="3 3" className="dark:opacity-10" />
                            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} dy={10} />
                            <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} />
                            <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#cbd5e1', strokeWidth: 1, strokeDasharray: '4 4' }} />
                            <Legend wrapperStyle={{ paddingTop: '20px' }} />
                            <Line type="monotone" dataKey="revenue" stroke="#0ea5e9" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} animationDuration={1000} />
                            <Line type="monotone" dataKey="orders" stroke="#f59e0b" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} animationDuration={1500} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Pie Chart - Side Panel */}
            <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-lg font-bold text-slate-800 dark:text-white">Device Usage</h3>
                </div>
                <div className="h-64 relative w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={pieData}
                                cx="50%"
                                cy="50%"
                                innerRadius={60}
                                outerRadius={80}
                                paddingAngle={5}
                                dataKey="value"
                                cursor="pointer"
                                onClick={(data, index) => alert(`Clicked slice: ${pieData[index].name} (${pieData[index].value})`)}
                            >
                                {pieData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="transparent" />
                                ))}
                            </Pie>
                            <Tooltip content={<CustomTooltip />} />
                            <Legend verticalAlign="bottom" height={36} />
                        </PieChart>
                    </ResponsiveContainer>
                    {/* Center Text Overlay */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <div className="text-center">
                            <span className="text-2xl font-bold text-slate-800 dark:text-white">1.2k</span>
                            <span className="block text-xs text-slate-500 dark:text-slate-400">Total Devices</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bar Chart - Bottom / Extra */}
            <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 lg:col-span-1 xl:col-span-3 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-lg font-bold text-slate-800 dark:text-white">User Acquisition</h3>
                    <button
                        onClick={() => alert("Downloading Chart Data...")}
                        className="text-xs font-medium text-primary-600 dark:text-primary-400 hover:underline"
                    >
                        Download Report
                    </button>
                </div>
                <div className="h-72 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={barData} barSize={40}>
                            <CartesianGrid vertical={false} stroke="#e2e8f0" strokeDasharray="3 3" className="dark:opacity-10" />
                            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} dy={10} />
                            <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} />
                            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'transparent' }} />
                            <Legend />
                            <Bar dataKey="active" fill="#0ea5e9" radius={[4, 4, 0, 0]} stackId="a" animationDuration={1000} />
                            <Bar dataKey="new" fill="#8b5cf6" radius={[4, 4, 0, 0]} stackId="a" animationDuration={1200} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};

export default Charts;
