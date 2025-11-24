import { useState, useContext, useEffect } from "react";
import "./Login.css";
import { useNavigate } from "react-router-dom";
import Authcontext from "../Context/Authcontext";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useContext(Authcontext);
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});

  // // Clear fields when user is logged out
  // useEffect(() => {
  //   const currentUser = localStorage.getItem("currentUser");
  //   if (currentUser) {
  //     setFormData({ email: "", password: "" });
  //   }
  // }, []);
  useEffect(() => {
    setFormData({ email: "", password: "" });
  }, [3]);


  function inputData(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  function validateEmail(email) {
    if (!email) return "Email is required";
    if (!/\S+@\S+\.\S+/.test(email)) return "Invalid email format";
    return null;
  }

  function validatePassword(password) {
    if (!password) return "Password is required";
    if (password.length < 8)
      return "Password must be at least 8 characters long";
    return null;
  }

  function handleSubmit(e) {
    e.preventDefault();

    const emailError = validateEmail(formData.email);
    const passwordError = validatePassword(formData.password);
    const newErrors = {};

    if (emailError) newErrors.email = emailError;
    if (passwordError) newErrors.password = passwordError;

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const existingUser = users.find(
      (u) =>
        u.email === formData.email.trim().toLowerCase() &&
        u.password === formData.password
    );

    if (existingUser) {
      localStorage.setItem("currentUser", JSON.stringify(existingUser));
      login(existingUser);
      alert(`Welcome back, ${existingUser.name}! 👋`);
      setFormData({ email: "", password: "" }); // clear fields after login
      navigate("/");
    } else {
      alert("Invalid email or password ❌");
    }
  }

  return (
    <>
      <div className="Form">
        <div className="form">
          <h1 className="form1">📍LocalLens</h1>
          <h4 className="form2">Welcome Back!</h4>
          <p className="form3">Sign in to discover amazing places near you</p>
        </div>

        <form className="text-center" onSubmit={handleSubmit}>
          <label>Email Address :</label>
          <br />
          <input
            className="Email"
            placeholder="Enter your email"
            name="email"
            type="email"
            value={formData.email}
            onChange={inputData}
          />
          {errors.email && <p style={{ color: "red" }}>{errors.email}</p>}
          <br />

          <label>Password :</label>
          <br />
          <input
            className="Password"
            placeholder="Enter your password"
            type="password"
            name="password"
            value={formData.password}
            onChange={inputData}
          />
          {errors.password && <p style={{ color: "red" }}>{errors.password}</p>}
          <br />

          <button type="submit" className="btn-sign">
            Sign In
          </button>

          <p className="account-text">Don't have an account?</p>
          <button
            type="button"
            className="btn-create"
            onClick={() => navigate("/Register")}
          >
            Create Account
          </button>
        </form>
      </div>
    </>
  );
};

export default Login;
