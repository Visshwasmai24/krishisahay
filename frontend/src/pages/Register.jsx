import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "FARMER"
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRegister = async () => {
    await fetch("http://localhost:8080/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });

    navigate("/login");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0D1F17] to-[#07140F]">

      <div className="bg-[#16241C] p-10 rounded-2xl w-96 border border-white/10 shadow-2xl">

        <h1 className="text-3xl font-bold mb-8 text-center">
          Create Account
        </h1>

        <input name="name" placeholder="Name"
          className="w-full mb-4 p-3 rounded-lg bg-[#0F1E18] border border-white/10"
          onChange={handleChange} />

        <input name="email" placeholder="Email"
          className="w-full mb-4 p-3 rounded-lg bg-[#0F1E18] border border-white/10"
          onChange={handleChange} />

        <input name="password" type="password" placeholder="Password"
          className="w-full mb-4 p-3 rounded-lg bg-[#0F1E18] border border-white/10"
          onChange={handleChange} />

        <select name="role"
          className="w-full mb-6 p-3 rounded-lg bg-[#0F1E18] border border-white/10"
          onChange={handleChange}>

          <option value="FARMER">Farmer</option>
          <option value="ADMIN">Admin</option>

        </select>

        <button
          onClick={handleRegister}
          className="w-full bg-green-600 hover:bg-green-700 p-3 rounded-lg transition shadow-lg shadow-green-500/30"
        >
          Register
        </button>

      </div>
    </div>
  );
}

export default Register;