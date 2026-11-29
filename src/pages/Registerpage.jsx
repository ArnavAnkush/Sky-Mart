import React, { useState } from "react";
import { useAuth } from "../hooks/useAuth";

const RegisterPage = () => {
  let { register, registerFormSubmit, handleSubmit, navigate, errors } =
    useAuth();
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
            Create your account and start shopping with us.
          </p>
        </div>

        {/* Register Form */}
        <form onSubmit={handleSubmit(registerFormSubmit)} className="space-y-5">
          {/* Name */}
          <div>
            <label className="block text-sm font-semibold text-heading mb-2">
              Full Name
            </label>

            <input
              type="text"
              placeholder="Enter your full name"
              {...register("name", {
                required: "Full name is required",
                minLength: {
                  value: 3,
                  message: "Name must contain at least 3 characters",
                },
              })}
              className="w-full px-4 py-3.5 bg-page border border-border rounded-xl text-heading placeholder:text-muted/70 outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all duration-200"
            />

            {errors.name && (
              <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-semibold text-heading mb-2">
              Email Address
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^\S+@\S+\.\S+$/,
                  message: "Enter a valid email address",
                },
              })}
              className="w-full px-4 py-3.5 bg-page border border-border rounded-xl text-heading placeholder:text-muted/70 outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all duration-200"
            />

            {errors.email && (
              <p className="text-red-500 text-sm mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-semibold text-heading mb-2">
              Password
            </label>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Create a password"
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 6,
                    message: "Minimum 6 characters required",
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
              <p className="text-red-500 text-sm mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Register Button */}
          <button
            type="submit"
            className="w-full bg-primary hover:bg-primary-hover active:scale-[0.98] text-white font-semibold py-3.5 rounded-xl transition-all duration-200 shadow-lg shadow-primary/20 cursor-pointer"
          >
            Create Account
          </button>
        </form>

        {/* Login Link */}
        <p className="text-center text-sm text-body mt-8">
          Already have an account?{" "}
          <button
            type="button"
            onClick={() => navigate("/")}
            className="text-primary font-bold hover:text-primary-hover cursor-pointer hover:underline transition"
          >
            Sign In
          </button>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;
