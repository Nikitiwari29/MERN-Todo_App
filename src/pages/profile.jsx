import React from 'react';
import {useState, useEffect} from 'react';

const API_URL = import.meta.env.VITE_API_URL;

const Profile = ({ user,setUser }) => {
  const [username,setUsername] = useState(user.name);
  const [editing,setEditing] = useState(false);

const handleSave = async () => {
  try {
    const token = localStorage.getItem("token");

    const res = await fetch(
      `${API_URL}/api/auth/update`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: username,
        }),
      }
    );

    const data = await res.json();

    if (res.ok) {
      setUser(data.user);

      localStorage.setItem(
        "user",
        JSON.stringify(data.user)
      );

      setEditing(false);

      alert("Username updated successfully");
    } else {
      alert(data.message);
    }

  } catch (error) {
    console.error("Error updating username:", error);
    alert("An error occurred while updating username.");
  }
};
  return (
    <div className="flex flex-col w-full items-center p-2 mt-4  rounded ">
      <h1 className="text-2xl font-bold">User Profile   </h1>
      <div className="bg-white dark:bg-gray-700 rounded p-4 mt-7 shadow-md ">
        <h3 className="text-xl font-bold bg-gray-200 rounded shadow-md p-4 m-4">Name</h3>
        <h4 className="text-lg bg-gray-100 p-1 rounded shadow-md m-4">{user.name}</h4>
        {editing?(
        <>
        <input value ={username} onChange={(e)=> setUsername(e.target.value)}
        className="border p-1 rounded"
       />
       <button onClick={handleSave} className='bg-blue-800 rounded m-1 p-1'>Save</button>
        </>
      ):(
        <></>
      )
    }
        <h3 className="text-xl font-bold bg-gray-200 rounded shadow-md p-1 m-4">Email</h3>
        <h4 className="text-lg bg-gray-100 p-1 rounded shadow-md m-4">{user.email}</h4>
        <h3 className="text-xl font-bold bg-gray-200 rounded shadow-md p-1 m-4">Account Status</h3>
        <h4 className="text-lg bg-gray-100 p-1 rounded shadow-md m-4">🟢Active</h4>

      </div>
      <button onClick={()=> setEditing(true)} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mt-4">
        Edit Username
      </button>
    </div>
  );
}

export default Profile;
