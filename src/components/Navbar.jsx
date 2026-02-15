import React, { useState } from 'react';
import { Search, Bell, Menu, User, Sun, Moon, ChevronDown, LogOut, Settings } from 'lucide-react';

const Navbar = ({ toggleSidebar, theme, toggleTheme }) => {
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const [searchValue, setSearchValue] = useState('');

    const handleSearch = (e) => {
        if (e.key === 'Enter') {
            alert(`Searching for: ${searchValue}`);
        }
    };

    return (
        <header className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 h-16 flex items-center justify-between px-4 lg:px-8 sticky top-0 z-40 transition-colors duration-300">
            {/* Left Section: Mobile Menu & Search */}
            <div className="flex items-center gap-4 flex-1">
                <button onClick={toggleSidebar} className="lg:hidden text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-700 transition">
                    <Menu size={24} />
                </button>

                <div className="relative hidden md:block max-w-md w-full">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400 pointer-events-none">
                        <Search size={18} />
                    </span>
                    <input
                        type="text"
                        value={searchValue}
                        onChange={(e) => setSearchValue(e.target.value)}
                        onKeyDown={handleSearch}
                        placeholder="Search for analytics, orders, or users..."
                        className="w-full pl-10 pr-4 py-2 bg-slate-100 dark:bg-slate-700 border-transparent focus:bg-white dark:focus:bg-slate-800 focus:ring-2 focus:ring-primary-500 focus:border-transparent rounded-lg text-sm transition-all duration-200 text-slate-700 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-500 outline-none"
                    />
                </div>
            </div>

            {/* Right Section: Actions */}
            <div className="flex items-center gap-3 sm:gap-4">
                {/* Theme Toggle */}
                <button
                    onClick={toggleTheme}
                    className="p-2 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors active:scale-95"
                    title="Toggle Theme"
                >
                    {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                </button>

                {/* Notifications */}
                <button
                    onClick={() => alert("You have 3 new notifications!")}
                    className="p-2 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors relative active:scale-95"
                    title="Notifications"
                >
                    <Bell size={20} />
                    <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white dark:border-slate-800 animate-pulse"></span>
                </button>

                {/* Profile Dropdown */}
                <div className="relative ml-2">
                    <button
                        onClick={() => setIsProfileOpen(!isProfileOpen)}
                        className="flex items-center gap-3 pl-2 sm:pl-4 sm:border-l border-slate-200 dark:border-slate-700 focus:outline-none group"
                    >
                        <div className="hidden sm:block text-right">
                            <p className="text-sm font-semibold text-slate-700 dark:text-slate-200 group-hover:text-primary-600 transition-colors">Khushi D.</p>
                            <p className="text-xs text-slate-500 dark:text-slate-400">Admin</p>
                        </div>
                        <div className="w-9 h-9 bg-gradient-to-tr from-primary-500 to-primary-600 rounded-full flex items-center justify-center text-white ring-2 ring-white dark:ring-slate-700 shadow-md transform group-active:scale-95 transition-transform">
                            <User size={18} />
                        </div>
                        <ChevronDown size={16} className={`text-slate-400 transition-transform duration-200 ${isProfileOpen ? 'rotate-180' : ''}`} />
                    </button>

                    {/* Dropdown Menu */}
                    {isProfileOpen && (
                        <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-100 dark:border-slate-700 py-1 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                            <div className="px-4 py-2 border-b border-slate-100 dark:border-slate-700 sm:hidden">
                                <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">Khushi D.</p>
                                <p className="text-xs text-slate-500 dark:text-slate-400">Admin</p>
                            </div>
                            <button onClick={() => alert("Viewing Profile...")} className="w-full flex items-center gap-2 px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
                                <User size={16} /> Profile
                            </button>
                            <button onClick={() => alert("Opening Settings...")} className="w-full flex items-center gap-2 px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
                                <Settings size={16} /> Settings
                            </button>
                            <div className="border-t border-slate-100 dark:border-slate-700 my-1"></div>
                            <button onClick={() => alert("Logging out...")} className="w-full flex items-center gap-2 px-4 py-2 text-sm text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-900/20 transition-colors">
                                <LogOut size={16} /> Logout
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Navbar;
