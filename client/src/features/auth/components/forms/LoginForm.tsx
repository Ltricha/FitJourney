import { useNavigate } from "react-router";
import { useAuthStore } from "../../store/useAuthStore";
import { Link } from "react-router";
import { useState } from "react";

import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";

export default function LoginForm() {
  const auth = useAuthStore();
  const navigate = useNavigate();
  const [inputType, setInputType] = useState("password");

  async function handleSubmit(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const formObject = Object.fromEntries(formData.entries());

    auth.login(formObject);
    navigate("/");
  }

  function togglePassword(e) {
    e.preventDefault();
    setInputType((prev) => (prev === "password" ? "text" : "password"));
  }

  return (
    <form
      className="h-120 w-120 p-8 shadow flex flex-col rounded-md gap-6 border-md bg-background-secondary"
      action=""
      onSubmit={handleSubmit}
    >
      <h2>Login</h2>
      <div>
        <label htmlFor="email">Email</label>
        <input type="text" name="email" />
      </div>

      <div>
        <label htmlFor="password">Password</label>
        <div className="relative">
          <input type={inputType} name="password" />
          <button
            className="absolute top-0 right-1.5 h-full"
            onClick={togglePassword}
          >
            {<FaEye />}
          </button>
        </div>
      </div>

      <button className="button w-full">Log in</button>
      <span>
        Need an account? Sign up <Link to="/register">here</Link>
      </span>
    </form>
  );
}
