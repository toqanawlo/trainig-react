import React, { useState } from "react";
import login from "../../public/images/login.webp";
import { MdOutlineEmail } from "react-icons/md";
import { FaUser } from "react-icons/fa6";
import { FaEyeSlash } from "react-icons/fa";
import Button from "./Button";
function Login() {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
  });
  function handleChange(field, value) {
    console.log(field, ":", value);

    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  }
  function handleValidation() {
    if (form.username.trim() === "") {
      alert("Username is required");
      return;
    }

    if (!form.email.includes("@")) {
      alert("Invalid email");
      return;
    }

    if (form.password.length < 7) {
      alert("Password must be at least 7 characters");
      return;
    }

    alert("Login Success!");
  }

  return (
    <div
      style={{ background: "#b06667", color: "#d3a3a1" }}
      className="w-full min-h-dvh flex justify-center"
    >
      <div className="grid grid-cols-2 items-center">
        <div>
          <img src={login} className="object-cover rounded-md" />
        </div>

        <div
          className="h-[466px] rounded-md"
          style={{ background: "#ffd0c0" }}
        >
          <h1
            className="text-center p-3 text-3xl font-extrabold"
            style={{ color: "#9f383d" }}
          >
            Login
          </h1>

          <form
            className="flex flex-col gap-2 justify-center p-4 text-xl"
            style={{ color: "#9f383d" }}
            onSubmit={(e) => e.preventDefault()}
          >
            {/* USERNAME */}
            <label className="font-medium">Username</label>
            <div className="flex items-center gap-2 relative">
              <input
                className="border-b-2 focus:outline-none text-black flex-1"
                style={{ borderBottom: "#9f383d 1px solid" }}
                value={form.username}
                onChange={(e) => handleChange("username", e.target.value)}
              />
              <FaUser className="absolute right-0" />
            </div>
            <p className="text-black text-sm">Your name: {form.username}</p>

            {/* EMAIL */}
            <label className="font-medium">Email</label>
            <div className="flex items-center relative  gap-2">
              <input
                className="border-b-2 focus:outline-none text-black flex-1"
                style={{ borderBottom: "#9f383d 1px solid" }}
                value={form.email}
                onChange={(e) => handleChange("email", e.target.value)}
              />
              <MdOutlineEmail  className="absolute right-0"  />
            </div>
            <p className="text-black text-sm">Your email: {form.email}</p>

            {/* PASSWORD */}
            <label className="font-medium">Password</label>
            <div className="flex items-center relative gap-2">
              <input
                type="password"
                className="border-b-2 focus:outline-none text-black flex-1"
                style={{ borderBottom: "#9f383d 1px solid" }}
                value={form.password}
                onChange={(e) => handleChange("password", e.target.value)}
              />
              <FaEyeSlash   className="absolute right-0" />
            </div>
            <p className="text-black text-sm">Your password: {form.password}</p>

            <div className="flex justify-center mt-5 text-white">
              <Button
                style={{ background: "#9f383d" }}
                className="w-30 p-2 rounded-2xl"
                onClick={handleValidation}
              >
                Login
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
