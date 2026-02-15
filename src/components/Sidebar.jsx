import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, BarChart3, Users, Settings, LogOut, X, PieChart, ShoppingBag } from 'lucide-react';

const Sidebar = ({ isOpen, toggleSidebar }) => {
    const menuItems = [
        { name: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/' },
        { name: 'Analytics', icon: <BarChart3 size={20} />, path: '/analytics' },
        { name: 'Orders', icon: <ShoppingBag size={20} />, path: '/orders' },
        { name: 'Users', icon: <Users size={20} />, path: '/users' },
        { name: 'Reports', icon: <PieChart size={20} />, path: '/reports' },
        { name: 'Settings', icon: <Settings size={20} />, path: '/settings' },
    ];

    return (
        <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-slate-900 border-r border-slate-800 transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 lg:static lg:inset-0 sticky top-0 h-screen flex flex-col shadow-xl`}>
            {/* Logo Section */}
            <div className="flex items-center justify-between px-6 h-16 border-b border-slate-800 shrink-0">
                <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gradient-to-tr from-primary-500 to-primary-600 rounded-lg flex items-center justify-center shadow-lg shadow-primary-500/20">
                        <span className="font-bold text-white text-lg">D</span>
                    </div>
                    <span className="text-xl font-bold tracking-tight text-white">DashPro</span>
                </div>
                <button onClick={toggleSidebar} className="lg:hidden text-slate-400 hover:text-white transition-colors">
                    <X size={20} />
                </button>
            </div>

            {/* Navigation Menu */}
            <nav className="flex-1 overflow-y-auto py-6 px-3 space-y-1 custom-scrollbar">
                <div className="px-3 mb-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">Menu</div>
                {menuItems.map((item) => (
                    <NavLink
                        key={item.name}
                        to={item.path}
                        className={({ isActive }) => `flex items-center space-x-3 px-3 py-2.5 rounded-lg transition-all duration-200 group ${isActive
                            ? 'bg-primary-600 text-white shadow-lg shadow-primary-600/20'
                            : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                            }`}
                    >
                        {({ isActive }) => (
                            <>
                                <span className={`${isActive ? 'text-white' : 'text-slate-400 group-hover:text-primary-400 transition-colors'}`}>
                                    {item.icon}
                                </span>
                                <span className="font-medium text-sm">{item.name}</span>
                                {item.name === 'Orders' && (
                                    <span className="ml-auto bg-primary-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">3</span>
                                )}
                            </>
                        )}
                    </NavLink>
                ))}

                <div className="mt-8 px-3 mb-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">Account</div>
                <NavLink to="/profile" className="flex items-center space-x-3 px-3 py-2.5 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white transition-all duration-200 group">
                    <Users size={20} className="group-hover:text-primary-400 transition-colors" />
                    <span className="font-medium text-sm">Profile</span>
                </NavLink>
            </nav>

            {/* Bottom Actions */}
            <div className="p-4 border-t border-slate-800 shrink-0">
                <button onClick={() => alert("Are you sure you want to sign out?")} className="flex items-center justify-center space-x-2 w-full px-4 py-2.5 text-slate-400 hover:bg-slate-800 hover:text-red-400 rounded-lg transition-all duration-200 group active:scale-95">
                    <LogOut size={18} />
                    <span className="font-medium text-sm">Sign Out</span>
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
