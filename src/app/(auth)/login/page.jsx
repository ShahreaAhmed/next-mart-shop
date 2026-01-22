"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { auth } from "@/lib/firebase.config";
import {
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  getIdToken,
} from "firebase/auth";

const MOCK_EMAIL = "admin@gmail.com";
const MOCK_PASSWORD = "123456";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  // ---------- Set cookie for mock login only ----------
  const setMockCookie = (userData) => {
    const expirationTime = 365 * 24 * 60 * 60 * 1000; // 1 year
    const expires = new Date(Date.now() + expirationTime).toUTCString();

    document.cookie = `isLoggedIn=true; path=/; expires=${expires}`;
    document.cookie = `user=${encodeURIComponent(JSON.stringify(userData))}; path=/; expires=${expires}`;
  };

  // ---------- Handle Login ----------
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // ✅ 1. Mock Login
      if (email.trim() === MOCK_EMAIL && password.trim() === MOCK_PASSWORD) {
        const mockUser = {
          email: MOCK_EMAIL,
          displayName: "Admin User",
          photoURL:
            "https://i.ibb.co/dsGDxfgc/user-profile-icon-circle-1256048-12499.avif",
          uid: "mock-admin-123",
          isMock: true,
        };

        setMockCookie(mockUser);
        router.push("/products");
        return;
      }

      // ✅ 2. Firebase Email Login
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );
      const user = userCredential.user;
      const token = await getIdToken(user);

      // ✅ Firebase login does NOT set mock cookie
      router.push("/products");
    } catch (error) {
      console.error(error);
      alert("Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  // ---------- Google Login ----------
  const handleGoogleSignIn = async () => {
    setLoading(true);
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      await getIdToken(user);

      // ✅ Firebase login does NOT set mock cookie
      router.push("/products");
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="md:min-h-screen py-10 flex items-center justify-center bg-base-200">
      <div className="card bg-base-100 w-full max-w-sm shadow-2xl mx-auto border border-gray-200">
        <div className="card-body">
          <h1 className="text-2xl text-center font-bold mb-2">Login Now</h1>
          <p className="text-xs text-center text-gray-500 mb-4">
            Use <b>admin@gmail.com</b> / <b>123456</b> for Mock Login
          </p>

          <form onSubmit={handleLogin}>
            <div className="form-control">
              <label className="label font-semibold">Email</label>
              <input
                type="email"
                className="input input-bordered mb-3"
                placeholder="email@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-control">
              <label className="label font-semibold">Password</label>
              <input
                type="password"
                className="input input-bordered mb-3"
                placeholder="******"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div className="mb-4">
              <a className="link link-hover text-sm text-primary">Forgot password?</a>
            </div>

            <button
              type="submit"
              className="btn btn-neutral w-full"
              disabled={loading}
            >
              {loading ? (
                <span className="loading loading-spinner"></span>
              ) : (
                "Login"
              )}
            </button>
          </form>

          <div className="divider text-xs text-gray-400">OR</div>

          <button
            type="button"
            onClick={handleGoogleSignIn}
            className="btn btn-outline w-full flex items-center justify-center gap-2 hover:bg-gray-50"
            disabled={loading}
          >
            <img
              className="w-5 h-5"
              src="https://www.svgrepo.com/show/475656/google-color.svg"
              alt="google"
            />
            Continue with Google
          </button>

          <div className="text-center mt-6">
            <p className="text-sm">
              Do not have an account?{" "}
              <Link href="/register" className="text-primary font-bold underline">
                Register
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
