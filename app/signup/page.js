"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const router = useRouter();

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit() {
  if (!form.email || !form.password)
    return alert("Fill all fields");

  const endpoint = isLogin ? "/api/login" : "/api/signup";

  const res = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(form)
  });

  const data = await res.json();

  if (!res.ok) return alert(data.error);

  localStorage.setItem("recruiter", JSON.stringify(data));
  router.push("/dashboard");
}

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-cyan-100 via-white to-cyan-200">

      {/* MAIN CARD */}
      <div className="flex rounded-3xl shadow-2xl overflow-hidden border bg-white/90 backdrop-blur-lg">

        {/* LEFT INFO PANEL */}
        <div className="hidden md:flex flex-col justify-center p-12 w-[420px] relative bg-gradient-to-br from-cyan-100 via-white to-cyan-200">

          {/* Glow effects */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-cyan-300 rounded-full blur-3xl opacity-40"></div>
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-blue-300 rounded-full blur-3xl opacity-40"></div>

          <h1 className="text-4xl font-bold mb-6 text-black">
            DMless Hiring
          </h1>

          <p className="text-gray-800 mb-8">
            Screen smarter, not harder. Create intelligent hiring links and automatically shortlist the best candidates.
          </p>

          <div className="space-y-4 text-black">

            <div className="flex gap-3 items-center">
              ⚡ Instant candidate filtering
            </div>

            <div className="flex gap-3 items-center">
              📊 Real-time analytics dashboard
            </div>

            <div className="flex gap-3 items-center">
              🔗 Shareable hiring links
            </div>

            <div className="flex gap-3 items-center">
              🎯 Automatic shortlisting
            </div>

          </div>
        </div>

        {/* RIGHT FORM PANEL */}
        <div className="p-12 w-[420px]">

          <h2 className="text-3xl font-bold mb-2 text-black">
            {isLogin ? "Welcome Back" : "Create Recruiter Account"}
          </h2>

          <p className="text-gray-700 mb-8">
            {isLogin
              ? "Login to access your dashboard"
              : "Start automating your hiring today"}
          </p>

          {!isLogin && (
            <div className="mb-5">
              <label className="text-sm font-semibold text-black">Full Name</label>
              <input
                name="name"
                className="w-full bg-white border-2 border-gray-400 p-4 rounded-xl mt-1 text-black placeholder-gray-500 shadow-sm focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none transition"
                onChange={handleChange}
              />
            </div>
          )}

          <div className="mb-5">
            <label className="text-sm font-semibold text-black">Email</label>
            <input
              name="email"
              className="w-full bg-white border-2 border-gray-400 p-4 rounded-xl mt-1 text-black placeholder-gray-500 shadow-sm focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none transition"
              onChange={handleChange}
            />
          </div>

          <div className="mb-6">
            <label className="text-sm font-semibold text-black">Password</label>
            <input
              type="password"
              name="password"
              className="w-full bg-white border-2 border-gray-400 p-4 rounded-xl mt-1 text-black placeholder-gray-500 shadow-sm focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none transition"
              onChange={handleChange}
            />
          </div>

          <button
            onClick={handleSubmit}
            className="w-full bg-black text-white py-4 rounded-xl text-lg font-semibold hover:scale-105 transition"
          >
            {isLogin ? "Login" : "Create Account"}
          </button>

          <p
            onClick={() => setIsLogin(!isLogin)}
            className="text-center mt-6 text-sm text-gray-600 cursor-pointer hover:text-black"
          >
            {isLogin
              ? "New recruiter? Create account"
              : "Already registered? Login"}
          </p>

        </div>
      </div>
    </div>
  );
}