import React from 'react';

const Sidebar = ({ page, setPage, isOpen }) => {
  const menuItems = [
    { name: 'Dashboard',page:"dashboard", icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"></path></svg> },
    { name: 'My Tasks',page:"todos", icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"></path></svg> },
    { name: 'Profile',page:"profile", icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg> },
  ];

  return (
    <div className={`absolute inset-y-0 left-0 transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:relative md:translate-x-0 z-50 w-64 bg-white dark:bg-gray-800 shadow-xl border-r border-gray-100 dark:border-gray-700 h-full transition-transform duration-300 flex-shrink-0`}>
      <div className="h-screen flex flex-col pt-6 sticky top-0">
        <nav className="flex-1 px-4 space-y-2 mt-4">
          {menuItems.map((item, index) => (
            <button
              onClick={() => setPage(item.page)}

              className={`flex items-center px-4 py-3 rounded-xl transition-all duration-200 group ${page===item.page ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 font-semibold' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700/50 hover:text-blue-600 dark:hover:text-blue-400'}`}
            >
              <div className={`mr-4 group-hover:scale-110 transition-transform duration-200 ${page===item.page ? 'text-blue-600 dark:text-blue-400' : ''}`}>
                {item.icon}
              </div>
              <span>{item.name}</span>
            </button>
          ))}
        </nav>
        
        <div className="p-6 mt-auto">
          <div className="bg-gradient-to-br from-indigo-50 to-blue-50 dark:from-gray-700 dark:to-gray-800 rounded-2xl p-5 border border-indigo-100 dark:border-gray-600 relative overflow-hidden">
            <div className="absolute top-0 right-0 -mr-4 -mt-4 w-16 h-16 bg-blue-100 dark:bg-gray-600 rounded-full opacity-50"></div>
            <h4 className="font-bold text-gray-800 dark:text-white mb-1 relative z-10">Pro Plan</h4>
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-4 relative z-10">Get unlimited access</p>
            <button className="w-full py-2.5 bg-white dark:bg-gray-900 text-blue-600 dark:text-blue-400 text-sm font-semibold rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-all relative z-10 hover:bg-blue-50 dark:hover:bg-gray-800">
              Upgrade
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
