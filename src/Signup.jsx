import { useState } from "react";

const API_URL = import.meta.env.VITE_API_URL;

function Signup({ onSignupSuccess, darkMode }){
    const[form,setForm]=useState({
        name:"",
        email:"",
        password:"",
    });
    const handleChange=(e)=>{
        setForm({...form,[e.target.name]: e.target.value
        });

    };
    const handleSignup=async(e)=>{
        e.preventDefault();

        const res=await fetch(`${API_URL}/api/auth/signup`,{
            method:"POST",
            headers:{
                "Content-Type":"application/json",
            },
            body:JSON.stringify(form),
        });
        const data = await res.json();
        alert(data.message);
        if (res.ok) {
            onSignupSuccess();
        }
    };
    return(
        <>
        <div className="bg-blue-100 dark:bg-gray-500 min-h-screen flex items-center justify-center">
            <form onSubmit={handleSignup} className={`bg-white p-6 rounded-md shadow-md w-full max-w-md mx-4`}>
                <h2 className="text-2xl font-bold mb-4">Sign Up</h2>
                <input name="name" value={form.name} onChange={handleChange} placeholder="Name" required className={`w-full border p-2 mb-3 rounded `} />
                <input name="email"   value={form.email} onChange={handleChange} placeholder="Email" required className={`w-full border p-2 mb-3 rounded `}/>
                <input name="password" type="password" value={form.password} onChange={handleChange} placeholder="Enter the password" minLength={8} required className={`w-full border p-2 mb-3 rounded`} />
                
                <button className="w-full bg-blue-800 text-white p-2 rounded">
                    Create Account
                </button>
                 </form>
        </div>
        </>
    )
}

export default Signup;
