"use client";

import { validateForm } from "@/utils/formValidation";
import { useState } from "react";

export default function ContactForm() {
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [category, setCategory] = useState<string>("general");
  const [message, setMessage] = useState<string>("");

  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const result = validateForm(name, email, message);

    if (result.error) {
      setError(result.error);
      return;
    }

    console.log("message sent");
    setError(null);
    setLoading(false);
  }

  function handleName(e: React.ChangeEvent<HTMLInputElement>) {
    setName(e.target.value);
  }

  function handleEmail(e: React.ChangeEvent<HTMLInputElement>) {
    setEmail(e.target.value);
  }

  function handleCategory(e: React.ChangeEvent<HTMLSelectElement>) {
    setCategory(e.target.value);
  }

  function handleMessage(e: React.ChangeEvent<HTMLTextAreaElement>) {
    setMessage(e.target.value);
  }

  return (
    <>
      <form
        onSubmit={handleSubmit}
        className="flex w-full flex-col gap-5">
        <label className="flex flex-col gap-2 text-sm font-medium">
          Name
          <input
            type="text"
            value={name}
            name="name"
            placeholder="Enter Your Full Name"
            maxLength={50}
            onChange={handleName}
            className="w-full rounded-lg border border-ink/15 bg-white px-4 py-3 text-base font-normal text-ink shadow-sm outline-none transition placeholder:text-ink/45 focus:border-ink/50 focus:ring-2 focus:ring-ink/10"
            required
          />
        </label>
        <label className="flex flex-col gap-2 text-sm font-medium">
          Email
          <input
            type="email"
            value={email}
            name="email"
            placeholder="Enter Your Email"
            maxLength={100}
            onChange={handleEmail}
            className="w-full rounded-lg border border-ink/15 bg-white px-4 py-3 text-base font-normal text-ink shadow-sm outline-none transition placeholder:text-ink/45 focus:border-ink/50 focus:ring-2 focus:ring-ink/10"
            required
          />
        </label>
        <label className="flex flex-col gap-2 text-sm font-medium">
          Select why you are contacting us
          <select name="category" value={category} onChange={handleCategory} className="w-full rounded-lg border border-ink/15 bg-white px-4 py-3 text-base font-normal text-ink shadow-sm outline-none transition focus:border-ink/50 focus:ring-2 focus:ring-ink/10">
            <option value="general">General Contact</option>
            <option value="football">Football</option>
            <option value="handball">Handball</option>
            <option value="basketball">BasketBall</option>
            <option value="alpine">Alpine Skiing</option>
          </select>
        </label>
        <label className="flex flex-col gap-2 text-sm font-medium">
          Message
          <textarea
            name="message"
            value={message}
            maxLength={1000}
            rows={4}
            className="w-full resize-y rounded-lg border border-ink/15 bg-white px-4 py-3 text-base font-normal text-ink shadow-sm outline-none transition placeholder:text-ink/45 focus:border-ink/50 focus:ring-2 focus:ring-ink/10"
            onChange={handleMessage}
            required></textarea>
        </label>
        <button type="submit" className="self-start cursor-pointer rounded-lg bg-ink px-6 py-3 font-medium text-white transition hover:bg-ink/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink">
          {loading ? "Sending" : "Send"}
        </button>
      </form>

      {error && <p role="alert" className="mt-4 rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800">{error}</p>}
    </>
  );
}
