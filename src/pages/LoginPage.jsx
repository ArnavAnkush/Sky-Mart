import React, { useState } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../hooks/useAuth";

const LoginPage = () => {
  let { register, loginFormSubmit, handleSubmit, navigate, errors } = useAuth();
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center bg-page px-4 py-10">
      <div className="w-full max-w-md bg-white p-8 sm:p-10 rounded-2xl shadow-xl shadow-slate-200/60 border border-border">
        {/* Logo */}
        <div className="text-center mb-9">
          <h1 className="text-4xl font-extrabold tracking-tight text-primary">
            Sky<span className="text-accent">Mart.</span>
          </h1>

          <p className="text-muted mt-3 text-sm">
            Welcome back! Please login to your account.
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit(loginFormSubmit)} className="space-y-6">
          {/* Email */}
          <div>
            <label className="block text-sm font-semibold text-heading mb-2">
              Email Address
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              {...register("email", { required: "Email is required" })}
              className="w-full px-4 py-3.5 bg-page border border-border rounded-xl text-heading placeholder:text-muted/70 outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all duration-200"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-semibold text-heading mb-2">
              Password
            </label>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 6,
                    message: "Minimum six characters are required",
                  },
                })}
                className="w-full px-4 py-3.5 pr-16 bg-page border border-border rounded-xl text-heading placeholder:text-muted/70 outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all duration-200"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-muted hover:text-primary transition"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
            {errors.password && (
              <p className="text-red-600">{errors.password.message}</p>
            )}
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full bg-primary hover:bg-primary-hover active:scale-[0.98] text-white font-semibold py-3.5 rounded-xl transition-all duration-200 shadow-lg shadow-primary/20"
          >
            Sign In
          </button>
        </form>

        {/* Register Link */}
        <p className="text-center text-sm text-body mt-8">
          Don't have an account?{" "}
          <button
            onClick={() => navigate("/register")}
            className="text-primary font-bold hover:text-primary-hover hover:underline transition cursor-pointer"
          >
            Create Account
          </button>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
