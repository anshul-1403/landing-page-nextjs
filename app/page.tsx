"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function Home() {
  const [dark, setDark] = useState(false);
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");

  function handleSubmit(e: any) {
    e.preventDefault();
    alert("Thanks for reaching out! 🙂");
    setEmail("");
    setMsg("");
  }

  return (
    <div
      className={`min-h-screen transition ${
        dark
          ? "bg-gray-900 text-white"
          : "bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 text-white"
      }`}
    >
      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 py-5 max-w-7xl mx-auto">
        <h1 className="text-2xl font-bold">LaunchX</h1>

        <div className="space-x-6 hidden md:block">
          <a href="#features">Features</a>
          <a href="#pricing">Pricing</a>
          <a href="#contact">Contact</a>
        </div>

        <button
          onClick={() => setDark(!dark)}
          className="bg-white text-black px-4 py-2 rounded-full text-sm font-semibold"
        >
          {dark ? "Light Mode ☀️" : "Dark Mode 🌙"}
        </button>
      </nav>

      {/* Hero */}
      <section className="relative flex flex-col items-center text-center px-6 mt-20">
        <div className="absolute top-24 w-[400px] h-[400px] bg-pink-500/30 blur-3xl -z-10"></div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl font-extrabold max-w-3xl"
        >
          Build & Launch Your Product Faster
        </motion.h2>

        <p className="mt-6 max-w-xl text-lg">
          A simple landing page built using Next.js and Tailwind CSS.
        </p>

        <div className="mt-8 flex gap-4">
          <button className="bg-white text-black px-8 py-3 rounded-full font-semibold">
            Start Free
          </button>
          <button className="border px-8 py-3 rounded-full">
            Live Demo
          </button>
        </div>
      </section>

      {/* Stats */}
      <section className="mt-24 flex justify-center gap-12 text-center">
        {[
          { v: "10K+", l: "Users" },
          { v: "99.9%", l: "Uptime" },
          { v: "25+", l: "Countries" },
        ].map((x, i) => (
          <div key={i}>
            <p className="text-4xl font-bold">{x.v}</p>
            <p>{x.l}</p>
          </div>
        ))}
      </section>

      {/* Features */}
      <section
        id="features"
        className="mt-32 bg-white text-gray-800 rounded-t-3xl px-8 py-20"
      >
        <h3 className="text-3xl font-bold text-center">Why Choose LaunchX?</h3>

        <div className="grid md:grid-cols-3 gap-10 mt-16 max-w-6xl mx-auto">
          {["Fast Setup", "Scalable", "Secure"].map((f, i) => (
            <div
              key={i}
              className="p-8 rounded-xl shadow bg-gray-50 hover:scale-105 transition"
            >
              <h4 className="text-xl font-semibold mb-3">{f}</h4>
              <p>
                Built to help students and developers launch projects quickly.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="bg-gray-100 text-gray-800 px-8 py-20">
        <h3 className="text-3xl font-bold text-center">Pricing</h3>

        <div className="grid md:grid-cols-3 gap-10 mt-16 max-w-6xl mx-auto">
          {[
            { name: "Starter", price: "$0" },
            { name: "Pro", price: "$29" },
            { name: "Enterprise", price: "$99" },
          ].map((p, i) => (
            <div key={i} className="bg-white p-8 rounded-xl shadow text-center">
              <h4 className="text-xl font-semibold">{p.name}</h4>
              <p className="text-4xl font-bold my-4">{p.price}</p>
              <button className="bg-indigo-600 text-white px-6 py-2 rounded-full">
                Choose
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="bg-gray-900 text-white px-8 py-20 text-center"
      >
        <h3 className="text-3xl font-bold mb-6">Contact Me</h3>

        <form
          onSubmit={handleSubmit}
          className="max-w-md mx-auto flex flex-col gap-4"
        >
          <input
            type="email"
            placeholder="Your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="p-3 rounded bg-gray-800 text-white placeholder-gray-400 outline-none"
          />

          <textarea
            placeholder="Your Message"
            value={msg}
            onChange={(e) => setMsg(e.target.value)}
            required
            className="p-3 rounded bg-gray-800 text-white placeholder-gray-400 outline-none"
          />

          <button className="bg-indigo-600 py-3 rounded font-semibold hover:bg-indigo-700 transition">
            Send Message
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer className="bg-black text-gray-400 text-center py-6">
        <p>
          Built with Next.js & Tailwind CSS by{" "}
          <span className="text-white">Anshul</span>
        </p>
      </footer>
    </div>
  );
}
