import React from "react";
import {PieChart,Pie,Cell,Tooltip,Legend,ResponsiveContainer} from "recharts";
const Dashboard = ({ todos = [] }) => {
    const total = todos.length;
    const completed = todos.filter(todo => todo.isCompleted).length;
    const pending = total - completed;
    const completionRate = total === 0
  ? 0
  : Math.round((completed / total) * 100);
    const chartData = [
        { name: "Completed", value: completed },
        { name: "Pending", value: pending }
    ];
    const COLORS = ["#0088FE", "#00C49F"];
    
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
      <div className="bg-white text-black p-5 rounded-lg mt-4 shadow-md">
  <h3 className="text-xl font-bold mb-3">Completion Rate</h3>

  <p className="text-2xl font-bold mb-3">{completionRate}%</p>

  <div className="w-full bg-gray-200 rounded-full h-4">
    <div
      className="bg-green-500 h-4 rounded-full"
      style={{ width: `${completionRate}%` }}
    ></div>
  </div>
</div>
      <div className="bg-white dark:bg-gray-700 rounded-xl shadow-md p-6 mt-8">

        <h2 className="text-xl font-bold mb-4 text-black dark:text-white">
          Task Completion Overview
        </h2>

        {total === 0 ? (
          <p className="text-center text-gray-500 py-12">
            No tasks available to display.
          </p>
        ) : (
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>

              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={65}
                outerRadius={100}
                paddingAngle={4}
                dataKey="value"
                nameKey="name"
              >

                {chartData.map((entry, index) => (
                  <Cell
                    key={entry.name}
                    fill={COLORS[index]}
                  />
                ))}

              </Pie>

              <Tooltip />
              <Legend />

            </PieChart>
          </ResponsiveContainer>
        )}

      </div>
    </div>

    </>
  );
};

export default Dashboard;
