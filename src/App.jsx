import { useEffect, useState } from 'react'
import './App.css'
import './index.css'
import swal from 'sweetalert2';
import Navbar from './components/navbar'
import Sidebar from './components/sidebar.jsx'
import Progressbar from './components/progressbar.jsx'
import Login from './login.jsx'
import Signup from './Signup.jsx'
import Dashboard from './pages/dashboard.jsx';
import Profile from './pages/profile.jsx';

function App() {
  const [todo, settodo] = useState("")
  const [searchTodo, setSearchTodo] = useState("")
  const [showFinished, setshowFinished] = useState(false)
  const [todos, settodos] = useState([]);
  const [page, setPage] = useState("todos");
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem("darkMode") === "true");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const fetchTodos = async () => {
    if (!user) return;
    try {
      const res = await fetch("http://localhost:5000/api/todos", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      if (res.ok) {
        const data = await res.json();
        settodos(data);
      }
    } catch (error) {
      console.error("Failed to fetch todos", error);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, [user]);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    }
    else {
      document.documentElement.classList.remove("dark")
    }
  }, [darkMode]);

  const handleEdit = async (e, id) => {
    let t = todos.filter((item) => item._id === id)
    settodo(t[0].todo)
    let newTodos = todos.filter((item) => item._id !== id)
    settodos(newTodos)
    try {
      await fetch(`http://localhost:5000/api/todos/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
    } catch (error) {
      console.error("Failed to delete for edit", error);
    }
  }

  const toggleFinished = (e) => {
    setshowFinished(!showFinished)
  }

  const handleDelete = (e, id) => {
    swal.fire({
      title: "Delete todo?",
      text: "Are you sure you want to delete this todo?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",

    }).then(async (result) => {
      if (result.isConfirmed) {
        const newtodos = todos.filter((item) => item._id !== id)
        settodos(newtodos)

        try {
          await fetch(`http://localhost:5000/api/todos/${id}`, {
            method: "DELETE",
            headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
          });
        } catch (error) {
          console.error("Failed to delete", error);
        }

        swal.fire({
          title: "Deleted!",
          text: "Your todo has been deleted.",
          icon: "success",
          timer: 2000,
          showConfirmButton: false
        })
      }
    })
  }

  const handleAdd = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/todos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({ todo, isCompleted: false }),
      });
      if (res.ok) {
        const newTodo = await res.json();
        settodos([newTodo, ...todos]); // Add to beginning as the backend sorts by createdAt: -1
        settodo("");
      }
    } catch (error) {
      console.error("Failed to add todo", error);
    }
  }

  const handleChange = (e) => {
    settodo(e.target.value)
  }

  const handleCheckbox = async (e) => {
    let id = e.target.name
    let index = todos.findIndex((item) => { return item._id === id })
    let newTodos = [...todos]
    const updatedStatus = !newTodos[index].isCompleted;
    newTodos[index].isCompleted = updatedStatus;
    settodos(newTodos)
    try {
      await fetch(`http://localhost:5000/api/todos/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({ isCompleted: updatedStatus }),
      });
    } catch (error) {
      console.error("Failed to update status", error);
    }
  }

  const handleLoginSuccess = (loggedInUser) => {
    setUser(loggedInUser);
    setPage("todos");
  }

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    setPage("login");
  }

  const toggleDarkMode = () => {
    setDarkMode((currentMode) => {
      localStorage.setItem("darkMode", String(!currentMode));
      return !currentMode;
    });
  }

  const searchText = searchTodo.trim().toLowerCase();
  const searchedTodos = todos.filter((item) =>
    item.todo?.toLowerCase().includes(searchText)
  );
  const pendingTodos = searchedTodos.filter((item) => !item.isCompleted);
  const finishedTodos = searchedTodos.filter((item) => item.isCompleted);
  const hasNoSearchResults = searchText && searchedTodos.length === 0;
  const total = todos.length;
  const completed = todos.filter((todo) => todo.isCompleted).length;

  return (
    <>
      <Navbar setPage={setPage} user={user} onLogout={handleLogout} darkMode={darkMode} onToggleDarkMode={toggleDarkMode} isSidebarOpen={isSidebarOpen} setIsSidebarOpen={setIsSidebarOpen} />
      
      {page === "login" && <Login onLogin={handleLoginSuccess} />}
      {page === "signup" && <Signup onSignupSuccess={() => setPage("login")} />}
      
      {["todos", "dashboard", "profile"].includes(page) && !user && (
        <div className="min-h-[calc(100vh-64px)] bg-blue-100 dark:bg-gray-500 text:white flex flex-col items-center justify-center gap-4 p-4 text-center">
          <h1 className="text-2xl font-bold text-blue-950 dark:text-white">Please log in to view your tasks</h1>
          <button onClick={() => setPage("login")} className="bg-blue-800 text-white rounded-md py-2 px-6 hover:bg-blue-600 transition-colors duration-200">Log In</button>
        </div>
      )}

      {["todos", "dashboard", "profile"].includes(page) && user && (
        <div className="bg-blue-100 dark:bg-gray-500 min-h-[calc(100vh-64px)] flex relative overflow-hidden">
          
          {/* Mobile Overlay */}
          {isSidebarOpen && (
            <div 
              className="fixed inset-0 bg-black/50 z-40 md:hidden"
              onClick={() => setIsSidebarOpen(false)}
            />
          )}

          <Sidebar
            page={page}
            setPage={(p) => { setPage(p); setIsSidebarOpen(false); }}
            isOpen={isSidebarOpen}
          />
          
          <div className="flex-1 flex flex-col w-full overflow-y-auto h-[calc(100vh-64px)]">
            {page === "dashboard" && <Dashboard todos={todos} />}
            {page === "profile" && <Profile user={user} setUser={setUser} />}

            {page === "todos" && (
              <div className="flex flex-col w-full px-4 md:px-10 lg:px-20 py-4 m-0 mx-auto max-w-5xl">
                <Progressbar completed={completed} total={total} />

                <h2 className="text-xl font-bold mt-4 dark:text-white">Add Todo</h2>
                <div className="flex flex-col sm:flex-row gap-2 mt-2 w-full max-w-lg">
                  <input onChange={handleChange} value={todo} type="text" className="flex-1 text-black border border-gray-300 rounded-md dark:bg-gray-700 dark:text-white py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Enter a new todo..." />
                  <button onClick={handleAdd} disabled={todo.length <= 3} className="bg-blue-800 text-white rounded-md py-2 px-6 hover:bg-blue-600 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap">Add</button>
                </div>
              
                <div className="w-full max-w-lg mt-6">
                  <input
                    onChange={(e) => setSearchTodo(e.target.value)}
                    value={searchTodo}
                    type="search"
                    className="w-full border border-gray-300 bg-white text-gray-800 dark:text-white dark:bg-gray-700 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Search pending and finished todos..."
                  />
                </div>
                
                <div className="flex items-center gap-2 mt-4">
                  <input type="checkbox" checked={showFinished} onChange={toggleFinished} id="showFinished" className="w-4 h-4 cursor-pointer" />
                  <label htmlFor="showFinished" className="text-gray-700 dark:text-gray-200 cursor-pointer select-none">Show Finished</label>
                </div>

                {(showFinished || searchText) && (
                  <>
                    <h2 className="text-xl font-bold mt-6 dark:text-white">Finished Todos</h2>
                    {finishedTodos.length === 0 && searchText && <div className="text-gray-500 dark:text-gray-300 mt-2">No finished todos found.</div>}
                    <div className="flex flex-col gap-3 mt-4">
                      {finishedTodos.map(item => (
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between bg-white dark:bg-gray-800 p-3 rounded-lg shadow-sm gap-3" key={item._id}>
                          <div className="flex items-center gap-3 flex-1 overflow-hidden">
                            <input type="checkbox" onChange={handleCheckbox} checked={item.isCompleted} name={item._id} className="w-5 h-5 flex-shrink-0 cursor-pointer" />
                            <span className={`flex-1 break-words overflow-hidden ${item.isCompleted ? 'line-through text-gray-400' : 'dark:text-white'}`}>{item.todo}</span>
                          </div>
                          <div className="flex gap-2 flex-shrink-0 self-end sm:self-auto">
                            <button onClick={(e) => { handleEdit(e, item._id) }} className="bg-blue-800 text-sm text-white rounded-md py-1.5 px-3 hover:bg-blue-600 transition-colors">Edit</button>
                            <button onClick={(e) => { handleDelete(e, item._id) }} className="bg-red-700 text-sm text-white rounded-md py-1.5 px-3 hover:bg-red-600 transition-colors">Delete</button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                )}

                <div className="mt-6 mb-8">
                  <h2 className="text-xl font-bold mb-4 dark:text-white">Pending Task</h2>
                  {todos.length === 0 && <div className="text-gray-500 dark:text-gray-300">No todos added yet.</div>}
                  {hasNoSearchResults && <div className="text-gray-500 dark:text-gray-300">No todos found.</div>}
                  <div className="flex flex-col gap-3">
                    {pendingTodos.map(item => (
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between bg-white dark:bg-gray-800 p-3 rounded-lg shadow-sm gap-3" key={item._id}>
                        <div className="flex items-center gap-3 flex-1 overflow-hidden">
                          <input type="checkbox" onChange={handleCheckbox} checked={item.isCompleted} name={item._id} className="w-5 h-5 flex-shrink-0 cursor-pointer" />
                          <span className={`flex-1 break-words overflow-hidden ${item.isCompleted ? 'line-through text-gray-400' : 'dark:text-white'}`}>{item.todo}</span>
                        </div>
                        <div className="flex gap-2 flex-shrink-0 self-end sm:self-auto">
                          <button onClick={(e) => { handleEdit(e, item._id) }} className="bg-blue-800 text-sm text-white rounded-md py-1.5 px-3 hover:bg-blue-600 transition-colors">Edit</button>
                          <button onClick={(e) => { handleDelete(e, item._id) }} className="bg-red-700 text-sm text-white rounded-md py-1.5 px-3 hover:bg-red-600 transition-colors">Delete</button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  )
}

export default App
