import { useState } from "react";

const API_URL = import.meta.env.VITE_API_URL;

function Login({ onLogin, darkMode }){
    const [form,setForm]=useState({
        email:"",
        password:"",
    });

    const handleChange=(e)=>{
        setForm({...form,[e.target.name]:e.target.value});

    };
    const handleLogin=async(e)=>{
        e.preventDefault();

        const res=await fetch(`${API_URL}/api/auth/login`,{
            method:"POST",
            headers:{
                "Content-Type":"application/json",
            },
            body:JSON.stringify(form),
        })

        const data = await res.json();

        if(data.token){
            localStorage.setItem("token",data.token);
            localStorage.setItem("user",JSON.stringify(data.user));
            onLogin(data.user);
        }
        alert(data.message);
    };

    return(
        <div className={` bg-blue-100 dark:bg-gray-400 min-h-screen flex items-center justify-center }`}>
            <form onSubmit={handleLogin} className="bg-white dark:bg-gray-200 p-6 rounded-md shadow-md w-full max-w-md mx-4">
              <h2 className="text-2xl font-bold mb-4">Log In</h2>

              <input name="email" value={form.email} onChange={handleChange} placeholder="Email" required className="bg-blue-100  w-full border p-2 mb-3 rounded "/>
              <input name="password" type="password" value={form.password} onChange={handleChange} placeholder="Enter the password" required className={`w-full border p-2 mb-3 rounded`} />

              <button className="w-full bg-blue-800 text-white p-2 rounded"> Log In</button>
            </form>
        </div>
    );

}

export default Login;
