import { useNavigate } from "react-router";
import { useState } from "react";
import axios from "axios";

export default function RegisterPage() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleRegister = async () => {
    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/api/auth/register", {
        name: form.name,
        email: form.email,
        password: form.password
      });

      alert("Registered successfully 🔥");
      navigate("/login");

    } catch (err) {
      alert(err.response?.data?.msg || "Error");
    }
  };

  return (
    <>
      <div className="min-h-screen bg-[url('https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0c/08/b3/01/shooting-sunrise-at-the.jpg?w=1200&h=-1&s=1')] bg-no-repeat bg-cover flex justify-center items-center">

        <div className="bg-gray-200/5 backdrop-blur-sm h-105 w-100 flex flex-col justify-around p-4 rounded-xl border border-white shadow-lg">

        {/* register */}

          <h1 className="text-white text-[30px] text-center">Register</h1>

          <div className="flex flex-col p-2 gap-4">
           
           {/* Name */}
            <input
              type="text"
              name="name"
              placeholder="Name"
              value={form.name}
              onChange={handleChange}
              className="text-white h-8 w-full p-2 border border-white rounded-md"
            />
 
            {/*Email */}
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              className="text-white h-8 w-full p-2 border border-white rounded-md"
            />
             
             {/*Password */}
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              className="text-white h-8 w-full p-2 border border-white rounded-md"
            />
             
             {/*confirm password*/}
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              value={form.confirmPassword}
              onChange={handleChange}
              className="text-white h-8 w-full p-2 border border-white rounded-md"
            />

          </div>

          <div className="flex flex-col items-center gap-3">

            <button
              onClick={handleRegister}
              className="p-2 bg-blue-300 text-black border border-blue-100 rounded-md"
            >
              Register
            </button>

            <div>
              <span className="text-white">already registered? </span>
              <span
                onClick={() => navigate("/login")}
                className="text-blue-500 cursor-pointer hover:underline"
              >
                Sign in
              </span>
            </div>

          </div>
        </div>
      </div>
    </>
  );
}