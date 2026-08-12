import React from "react";
const Dashboard = ({ todos = [] }) => {
    const total = todos.length;
    const completed = todos.filter(todo => todo.isCompleted).length;
    const pending = total - completed;
   
  return (
    <>
    <div className="m-4 p-7">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <div className="bg-blue-800 dark:bg-gray-700 rounded grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4 mt-4 shadow-md">
        <div className="bg-white text-black  p-4 rounded-lg w-full h-full" >
        <h3 className="text-xl font-bold bg-gray-200 rounded shadow-md p-1 m-4">Total task</h3> <h4 className="text-lg bg-gray-100 p-1 rounded shadow-md m-4">{total}</h4> </div>
        <div  className="bg-white text-black p-4 rounded-lg w-full h-full"> <h3 className="text-xl font-bold bg-gray-200 rounded shadow-md p-1 m-4">Completed tasks</h3> <h4 className="text-lg bg-gray-100 p-1 rounded shadow-md m-4">{completed}</h4></div>
        <div  className="bg-white text-black p-4 rounded-lg w-full h-full "> <h3 className="text-xl font-bold bg-gray-200 rounded shadow-md p-1 m-4">Pending tasks</h3> <h4 className="text-lg bg-gray-100 p-1 rounded shadow-md m-4">{pending}</h4></div>
        
      </div>
    </div>
    </>
  );
};

export default Dashboard;
