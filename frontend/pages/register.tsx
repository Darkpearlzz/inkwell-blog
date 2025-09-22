import { useState, ChangeEvent, FormEvent } from "react";

export default function Register() {
  const [form, setForm] = useState({ username: "", email: "", password: "" });

  const handleChange = (e: ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto py-8">
      <input
        name="username"
        onChange={handleChange}
        placeholder="Username"
        className="block mb-2"
      />
      <input
        name="email"
        onChange={handleChange}
        placeholder="Email"
        className="block mb-2"
      />
      <input
        name="password"
        type="password"
        onChange={handleChange}
        placeholder="Password"
        className="block mb-2"
      />
      <button type="submit" className="bg-blue-500 text-white px-4 py-2">
        Register
      </button>
    </form>
  );
}
