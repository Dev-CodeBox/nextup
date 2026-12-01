"use client";

import { signupUser, loginUser } from "@/actions/auth.actions";
import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

import Input from "./Input";
import Button from "./Button";

export default function AuthForm() {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  async function handleSubmit(e) {
    e.preventDefault();

    if (loading) return;

    setLoading(true);

    const loadingToast = toast.loading("Please wait...");

    try {
      const formData = new FormData(e.currentTarget);

      const result = isLogin
        ? await loginUser(formData)
        : await signupUser(formData);

      console.log("AUTH RESPONSE:", result);

      toast.dismiss(loadingToast);

      if (result.success) {
        toast.success(result.message);

        if (isLogin) {
          router.refresh();

          setTimeout(() => {
            router.replace("/dashboard");
          }, 100);

          return;
        }

        setIsLogin(true);

        toast.success("Account created successfully. Please login.");

        e.target.reset();

        return;
      }

      toast.error(result.message);
    } catch (error) {
      console.log(error);

      toast.dismiss(loadingToast);

      toast.error("Something went wrong");
    } finally {
      toast.dismiss(loadingToast);

      setLoading(false);
    }
  }

  return (
    <div className="w-full max-w-[380px]">
      <div className="flex bg-[#0d3b82] rounded-full p-1 shadow-lg mb-8">
        <button
          type="button"
          onClick={() => setIsLogin(true)}
          className={`w-1/2 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
            isLogin ? "bg-white text-[#0d3b82]" : "text-white"
          }`}
        >
          Login
        </button>

        <button
          type="button"
          onClick={() => setIsLogin(false)}
          className={`w-1/2 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
            !isLogin ? "bg-white text-[#0d3b82]" : "text-white"
          }`}
        >
          Sign Up
        </button>
      </div>

      <div className="bg-white/40 backdrop-blur-md rounded-md border border-white/30 shadow-2xl p-8">
        <form onSubmit={handleSubmit}>
          <div className="space-y-5">
            {!isLogin && (
              <Input
                name="name"
                icon="user"
                type="text"
                placeholder="Full Name"
              />
            )}

            <Input
              name="email"
              icon="mail"
              type="email"
              placeholder="Email Address"
            />

            <Input
              name="password"
              icon="lock"
              type="password"
              placeholder="Password"
            />

            {!isLogin && (
              <Input
                name="confirmPassword"
                icon="lock"
                type="password"
                placeholder="Confirm Password"
              />
            )}
          </div>

          <div className="mt-8">
            <Button type="submit" disabled={loading}>
              {loading ? "PLEASE WAIT..." : isLogin ? "LOGIN" : "SIGN UP"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
