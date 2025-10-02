import {useState} from "react";
import { Link } from 'react-router-dom';
import {useNavigate} from 'react-router-dom';

const Signup = () => {
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        confirmEmail: "",
        password: "",
        confirmPassword: "",
    });

    const navigate = useNavigate();

    const handleChange = (e)=>{
        const {name,value} =e.target;
        setFormData((prev)=>({
            ...prev,[name]: value
        }));
    };
    const handleSubmit = (e)=>{
        e.preventDefault();
        
        if(formData.email !== formData.confirmEmail){
            alert("Emails do not match");
            return;
        }
        if(formData.password !== formData.confirmPassword){
            alert("Passwords do not match");
            return;
        }
        if(formData.firstName===""||formData.lastName===""||formData.email===""||formData.confirmEmail===""||formData.password===""||formData.confirmPassword===""){
            alert("Fill the Missing fields")
            return;
        }

        const nameonly = /^[A-Za-z ]+$/;
        if (!nameonly.test(formData.firstName)){
            alert("Name must contain only alphabets");
            return;}

        if (!nameonly.test(formData.lastName)){
            alert("Name must contain only alphabets");
            return;}
    
        const emailonly = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if (!emailonly.test(formData.email)){
            alert("Please enter a valid email address")
            return;}

        const passwordonly = /^(?=.*?[#@$%^&*-])/;
        if (!passwordonly.test(formData.password)){
            alert("Password must contain special characters")
            return;}

        
        const {confirmEmail, confirmPassword, ...userData} = formData;
        localStorage.setItem('user',JSON.stringify(userData));
        alert ("Signup Successful")
        navigate('/signin');

        

    };

  return (
    
    <div className="flex flex-col items-center justify-center h-screen">
      <div className="w-full max-w-md bg-[#222] rounded-xl shadow-md py-8 px-8">
        <h2 className="text-[28px] font-bold text-white mb-8 text-center">Sign up</h2>
        <form onSubmit={handleSubmit} className="flex flex-col">
          <div className="flex space-x-4 mb-4">
            <input
              type="text"
              name="firstName"
              placeholder="First Name"
              value={formData.firstName}
              onChange={handleChange}
              className="mr-2 bg-gray-700 text-white border-0 rounded-md 
              p-2 w-1/2 focus:bg-gray-600 focus:outline-none 
              transition ease-in-out duration-150 placeholder-gray-300"
            />
            <input
              type="text"
              name="lastName"
              placeholder="Last Name"
              value={formData.lastName}
              onChange={handleChange}
              className="bg-gray-700 text-white border-0 rounded-md 
              p-2 w-1/2 focus:bg-gray-600 focus:outline-none 
              transition ease-in-out duration-150 placeholder-gray-300"
            />
          </div>

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="bg-gray-700 text-white border-0 rounded-md 
            p-2 mb-4 focus:bg-gray-600 focus:outline-none 
            transition ease-in-out duration-150 placeholder-gray-300"
          />

          <input
            type="email"
            name="confirmEmail"
            placeholder="Confirm Email"
            value={formData.confirmEmail}
            onChange={handleChange}
            className="bg-gray-700 text-white border-0 rounded-md 
            p-2 mb-4 focus:bg-gray-600 focus:outline-none 
            transition ease-in-out duration-150 placeholder-gray-300"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="bg-gray-700 text-white border-0 rounded-md
             p-2 mb-4 focus:bg-gray-600 focus:outline-none
              transition ease-in-out duration-150 placeholder-gray-300"
          />

          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={formData.confirmPassword}
            onChange={handleChange}
            className="bg-gray-700 text-white border-0 rounded-md
             p-2 mb-4 focus:bg-gray-600 focus:outline-none 
             transition ease-in-out duration-150 placeholder-gray-300"
          />

          <button
            type="submit"
            className="bg-gradient-to-r from-indigo-500 to-blue-500
             text-white font-medium rounded-md py-2 px-4 
             hover:bg-indigo-600 hover:to-blue-600 transition ease-in duration-200"
          >
            Sign Up
          </button>

          <p className="text-white mt-4 text-center">
            Already have an account?
            <Link
              to="/signin"
              className="text-white-500 hover:underline mt-4 px-1">Sign In
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Signup
