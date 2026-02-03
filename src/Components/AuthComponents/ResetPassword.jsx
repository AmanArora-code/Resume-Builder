import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const ResetPassword = () => {
  const [resetEmail, setResetEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!resetEmail.trim()) {
      toast.error("Email is required");
      return;
    }

    const emailRegex = /\S+@\S+\.\S+/;
    if (!emailRegex.test(resetEmail)) {
      toast.error("Enter a valid email");
      return;
    }

    setLoading(true);

    // Simulate backend sending OTP
    setTimeout(() => {
      toast.success("Reset code sent to your email!");

      // Navigate to OTP page
      navigate("/reset/otp", {
        state: { email: resetEmail }, // pass email
      });

      setLoading(false);
    }, 1200);
  };

  return (
    <section className="h-[90vh] w-full flex justify-center items-center">
      <article className="w-[400px] bg-white shadow-md rounded-md p-5">
        <header>
          <h1 className="text-center text-2xl font-semibold">Reset Password</h1>
        </header>

        <main>
          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <div className="flex flex-col gap-1">
              <label>Email</label>
              <input
                type="email"
                placeholder="Enter your registered email"
                onChange={(e) => setResetEmail(e.target.value)}
                className="border-2 w-full px-2 py-2 rounded-md outline-none"
              />
            </div>

            <button
              disabled={loading}
              className={`w-full bg-blue-600 text-white py-2 rounded-md mt-3 ${
                loading ? "opacity-60" : ""
              }`}
            >
              {loading ? "Sending..." : "Reset Password"}
            </button>
          </form>
        </main>

        <footer className="mt-4 flex justify-between">
          <NavLink
            className="text-xs font-semibold hover:underline"
            to="/login"
          >
            Already know password?
          </NavLink>
          <NavLink
            className="text-xs text-red-600 font-semibold hover:underline"
            to="/register"
          >
            Don't have an account?
          </NavLink>
        </footer>
      </article>
    </section>
  );
};

export default ResetPassword;
