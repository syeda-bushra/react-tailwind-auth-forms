import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FaFacebook } from "react-icons/fa";
import { FaGoogle } from "react-icons/fa";

const Signin = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleSubmit = (e)=>{
        e.preventDefault();

        const storedUser = JSON.parse(localStorage.getItem('user'));

        if (email!==storedUser){
            alert("No user found. Please sign up first")
            navigate('/')
            return;
        }

        if (email===storedUser.email && password===storedUser.password){
            alert(`Login Successful! Welcome ${storedUser.lastName}`)
            localStorage.getItem("loggedInUserName", storedUser.lastName);
            navigate('./Dashboard')
        }
        else{
            alert("Invalid Email or Password")
        }
    }
    
  return (
    <div>
        <div className="flex flex-col items-center justify-center h-screen ">
            <div className="w-full max-w-md bg-[#222] rounded-xl shadow-md py-8 px-8 ">
                <h2 className="text-[28px] font-bold text-white mb-2 text-center pb-8">Sign In</h2>
                <form className="flex flex-col" onSubmit={handleSubmit}>
                    <input
                    placeholder="Email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mb-4 bg-gray-700 text-white border-0 rounded-md 
                    p-2 focus:bg-gray-600 focus:outline-none
                    transition ease-in-out duration-150 placeholder-gray-300 w-96"
                    />
                    <input 
                    placeholder="Password"
                    type="password"
                    value ={password}
                    onChange={(e)=>setPassword(e.target.value)}
                    className="bg-gray-700 text-white border-0 rounded-md 
                    p-2 focus:bg-gray-600 focus:outline-none
                    transition ease-in-out duration-150 placeholder-gray-300 w-96"
                    /> 

                    <a className="text-white text-center mt-4 mb-2">Forgot Password?</a>
                    <button className="bg-gradient-to-r 
                     from-indigo-500 to-blue-500 text-white font-medium 
                     rounded-md py-2 px-4 hover:bg-indigo-600 hover:to-blue-600
                     transition ease-in duration-200" 
                     type="submit">Sign In</button>
                     <p className="text-white mt-4 text-center ">Don't have an account ?
                        <Link to="/" className="text-white-500 hover:underline mt-4 px-1"> Sign Up</Link>
                     </p>

                     <div className="flex items-center opacity-15 shadow-lg p-3">
                        <div className="flex-grow border-t border-gray-300"></div>
                        <span className="px-3 text-gray-100 ">Or</span>
                        <div className="flex-grow border-t border-gray-300 "></div>
                    </div>


                    <div className="flex flex-col">
                        <button type="submit"
                        className="flex items-center justify-center gap-2 bg-gradient-to-r 
                        from-indigo-500 to-blue-500 text-white font-medium 
                        rounded-md py-2 px-4 hover:from-indigo-600 hover:to-blue-600
                        transition ease-in duration-200 mb-4" >
                            <FaFacebook className="text-lg" /><span>Sign In with Facebook</span>
                            </button>
                    </div>

                    <div className="flex flex-col ">
                        <button type="submit"
                        className=" flex items-center justify-center gap-2 bg-white hover:bg-gray-500 text-black font-medium 
                        rounded-md py-2 px-4 transition ease-in duration-200 " >
                            <FaGoogle className="text-lg"/>Sign In with Google</button>

                    </div>
                    
                </form>
            </div>


        </div>
      
    </div>
  )
}

export default Signin
