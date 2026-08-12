const Navbar = ({ setPage, user, onLogout, darkMode, onToggleDarkMode, isSidebarOpen, setIsSidebarOpen }) => {
  return (
    <nav className={`${darkMode ? 'bg-gray-950' : 'bg-blue-800'} text-white p-4 shadow-md flex justify-between items-center relative z-50`}>
      <div className="flex items-center gap-4">
        {user && (
          <button 
            className="md:hidden p-1 rounded-md hover:bg-white/10 transition-colors"
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
          </button>
        )}
        <span onClick={() => setPage("todos")} className='font-bold italic underline cursor-pointer text-lg'>Task Manager</span>
      </div>
      <ul className='flex items-center gap-4 sm:gap-6 flex-wrap justify-end'>
        <li onClick={() => setPage("todos")} className='cursor-pointer hover:font-bold transition-all duration-200 hidden sm:block'>Your tasks</li>
        {!user && <li onClick={() => setPage("signup")} className='cursor-pointer hover:font-bold transition-all duration-200'>Sign Up</li>}
        {!user && <li onClick={() => setPage("login")} className='cursor-pointer hover:font-bold transition-all duration-200'>Log In</li>}
        {user && <li className='font-semibold hidden sm:block'>Hi, {user.name ? user.name.split(' ')[0] : 'User'}</li>}
        <li>
          <button onClick={onToggleDarkMode} className='rounded-md border border-white/40 px-3 py-1 text-sm hover:bg-white/10 transition-colors duration-200 flex items-center justify-center'>
            {darkMode ? '🌞' : '🌙'}
          </button>
        </li>
        {user && <li onClick={onLogout} className='cursor-pointer hover:font-bold transition-all duration-200 text-sm sm:text-base'>Logout</li>}
      </ul>
    </nav>
  )
}

export default Navbar
