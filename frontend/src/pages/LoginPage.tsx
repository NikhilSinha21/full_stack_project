import { useNavigate } from "react-router";
import { useState } from "react";
import axios from "axios";

export default function RegisterPage() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.type]: e.target.value
    });
  };

  const handleLogin = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        form
      );

      localStorage.setItem("token", res.data.token);

      alert("Login successful");

      navigate("/");

    } catch (err) {
      alert(err.response?.data?.msg || "Login failed");
    }
  };

  return (
    <>
      <div className="min-h-screen bg-[url('https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0c/08/b3/01/shooting-sunrise-at-the.jpg?w=1200&h=-1&s=1')] bg-no-repeat bg-cover flex justify-center items-center">

        <div className="bg-gray-200/5 backdrop-blur-sm h-105 w-100 flex flex-col justify-around p-4 rounded-xl border border-white shadow-lg">

          <h1 className="text-white text-[30px] text-center">Sign In</h1>

          <div className="flex flex-col p-2">

            <input
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              className="text-white h-8 w-full p-2 mt-5 border border-white rounded-md"
            />

            <input
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              className="text-white h-8 w-full p-2 mt-5 border border-white rounded-md"
            />

          </div>

          <div className="flex flex-col items-center gap-2.5 pt-2">

            <button
              onClick={handleLogin}
              className="p-2 bg-blue-300 text-black border border-blue-100 rounded-md"
            >
              Sign-in
            </button>

            <div>
              <span className="text-white">Don't have an account? </span>
              <span
                onClick={() => navigate("/register")}
                className="text-blue-500 cursor-pointer hover:underline"
              >
                Register
              </span>
            </div>

          </div>

        </div>
      </div>
    </>
  );
}