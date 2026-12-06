"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Label } from "@/components/ui/label";

const field = "w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-gray-900 shadow-form focus:border-bankGradient focus:outline-none";

export default function AuthForm({ type }: { type: "sign-in" | "sign-up" }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const signUp = type === "sign-up";

  return (
    <section className="flex w-full max-w-[420px] flex-col gap-8">
      <Link href="/" className="flex items-center gap-2">
        <Image src="/icons/logo.svg" width={34} height={34} alt="Horizon logo" />
        <h1 className="font-ibm-plex-serif text-[26px] font-bold text-black-1">Horizon</h1>
      </Link>
      <div className="flex flex-col gap-1">
        <h2 className="text-2xl font-semibold text-gray-900 lg:text-3xl">{signUp ? "Sign Up" : "Log In"}</h2>
        <p className="text-gray-600">{signUp ? "Please enter your details" : "Welcome back! Please enter your details."}</p>
      </div>
      <form
        className="flex flex-col gap-5"
        onSubmit={(e) => {
          e.preventDefault();
          const data = new FormData(e.currentTarget);
          const password = String(data.get("password") ?? "");
          if (password.length < 8) return setError("Password must be at least 8 characters.");
          setError("");
          router.push("/"); // demo only: no real authentication yet
        }}
      >
        {signUp && (
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="firstName">First name</Label>
              <input id="firstName" name="firstName" required autoComplete="given-name" className={field} placeholder="Alex" />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="lastName">Last name</Label>
              <input id="lastName" name="lastName" required autoComplete="family-name" className={field} placeholder="Morgan" />
            </div>
          </div>
        )}
        <div className="flex flex-col gap-2">
          <Label htmlFor="email">Email</Label>
          <input id="email" name="email" type="email" required autoComplete="email" className={field} placeholder="alex.morgan@example.com" />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="password">Password</Label>
          <input id="password" name="password" type="password" required autoComplete={signUp ? "new-password" : "current-password"} className={field} placeholder="At least 8 characters" />
        </div>
        {error && <p role="alert" className="text-sm text-[#f04438]">{error}</p>}
        <button type="submit" className="rounded-lg bg-bank-gradient py-3 font-semibold text-white shadow-form">
          {signUp ? "Create account" : "Log in"}
        </button>
      </form>
      <p className="text-center text-sm text-gray-600">
        {signUp ? "Already have an account? " : "Don't have an account? "}
        <Link href={signUp ? "/sign-in" : "/sign-up"} className="font-semibold text-bankGradient">
          {signUp ? "Log in" : "Sign up"}
        </Link>
      </p>
      <p className="rounded-lg bg-sky-1 p-3 text-center text-xs text-gray-600">
        Demo build: the form is not connected to a real auth service yet.
      </p>
    </section>
  );
}
