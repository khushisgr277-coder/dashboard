import React, { useState } from 'react';
import { MoreHorizontal, Download, Filter, ChevronLeft, ChevronRight } from 'lucide-react';

const Table = () => {
    const allTransactions = [
        { id: 1, user: 'John Doe', amount: '$450.00', status: 'Completed', date: 'Oct 24, 2023', img: 'https://i.pravatar.cc/150?u=a042581f4e29026024d' },
        { id: 2, user: 'Jane Smith', amount: '$120.50', status: 'Pending', date: 'Oct 24, 2023', img: 'https://i.pravatar.cc/150?u=a042581f4e29026704d' },
        { id: 3, user: 'Robert Fox', amount: '$950.00', status: 'Completed', date: 'Oct 23, 2023', img: 'https://i.pravatar.cc/150?u=a04258114e29026302d' },
        { id: 4, user: 'Cody Fisher', amount: '$35.00', status: 'Failed', date: 'Oct 22, 2023', img: 'https://i.pravatar.cc/150?u=a048581f4e29026024d' },
        { id: 5, user: 'Esther Howard', amount: '$210.25', status: 'Completed', date: 'Oct 21, 2023', img: 'https://i.pravatar.cc/150?u=a042581f4e29026021d' },
        { id: 6, user: 'Jenny Wilson', amount: '$670.00', status: 'Completed', date: 'Oct 20, 2023', img: 'https://i.pravatar.cc/150?u=a042581f4e29026022d' },
        { id: 7, user: 'Guy Hawkins', amount: '$110.00', status: 'Processing', date: 'Oct 19, 2023', img: 'https://i.pravatar.cc/150?u=a042581f4e29026023d' },
    ];

    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5;
    const totalPages = Math.ceil(allTransactions.length / itemsPerPage);

    const getStatusStyle = (status) => {
        switch (status) {
            case 'Completed': return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400';
            case 'Pending': return 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400';
            case 'Processing': return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400';
            case 'Failed': return 'bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400';
            default: return 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300';
        }
    };

    // Pagination Logic
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = allTransactions.slice(indexOfFirstItem, indexOfLastItem);

    return (
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 overflow-hidden flex flex-col h-full">
            {/* Header */}
            <div className="p-6 border-b border-slate-100 dark:border-slate-700 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h3 className="text-lg font-bold text-slate-800 dark:text-white">Recent Orders</h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Manage transaction history</p>
                </div>
                <div className="flex gap-2">
                    <button className="p-2 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors">
                        <Filter size={18} />
                    </button>
                    <button className="flex items-center gap-2 px-3 py-2 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-lg text-sm font-medium hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors">
                        <Download size={16} /> Export
                    </button>
                </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead className="bg-slate-50 dark:bg-slate-700/50">
                        <tr>
                            <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">User</th>
                            <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Date</th>
                            <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Amount</th>
                            <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Status</th>
                            <th className="px-6 py-4 text-right text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                        {currentItems.map((t) => (
                            <tr key={t.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-700/50 transition-colors">
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="flex items-center">
                                        <div className="h-10 w-10 flex-shrink-0">
                                            <img className="h-10 w-10 rounded-full object-cover ring-2 ring-white dark:ring-slate-600" src={t.img} alt="" />
                                        </div>
                                        <div className="ml-4">
                                            <div className="text-sm font-medium text-slate-900 dark:text-white">{t.user}</div>
                                            <div className="text-xs text-slate-500 dark:text-slate-400">ID: #{1000 + t.id}</div>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="text-sm text-slate-600 dark:text-slate-300">{t.date}</div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="text-sm font-bold text-slate-900 dark:text-white">{t.amount}</div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusStyle(t.status)}`}>
                                        {t.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                    <button className="text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                                        <MoreHorizontal size={20} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Pagination Footer */}
            <div className="p-4 border-t border-slate-100 dark:border-slate-700 flex items-center justify-between mt-auto">
                <div className="text-sm text-slate-500 dark:text-slate-400">
                    Showing <span className="font-medium text-slate-800 dark:text-slate-200">{indexOfFirstItem + 1}</span> to <span className="font-medium text-slate-800 dark:text-slate-200">{Math.min(indexOfLastItem, allTransactions.length)}</span> of <span className="font-medium text-slate-800 dark:text-slate-200">{allTransactions.length}</span> results
                </div>
                <div className="flex gap-2">
                    <button
                        disabled={currentPage === 1}
                        onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                        className={`p-2 rounded-lg border ${currentPage === 1 ? 'border-slate-100 text-slate-300 dark:border-slate-700 dark:text-slate-600 cursor-not-allowed' : 'border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-700'}`}
                    >
                        <ChevronLeft size={16} />
                    </button>
                    <button
                        disabled={currentPage === totalPages}
                        onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                        className={`p-2 rounded-lg border ${currentPage === totalPages ? 'border-slate-100 text-slate-300 dark:border-slate-700 dark:text-slate-600 cursor-not-allowed' : 'border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-700'}`}
                    >
                        <ChevronRight size={16} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Table;
