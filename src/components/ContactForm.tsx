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
        className="flex flex-col gap-5 justify-center items-center">
        <label>
          Name:
          <input
            type="text"
            value={name}
            name="name"
            placeholder="Enter Your Full Name"
            maxLength={50}
            onChange={handleName}
            required
          />
        </label>
        <label>
          Email:
          <input
            type="email"
            value={email}
            name="email"
            placeholder="Enter Your Email"
            maxLength={100}
            onChange={handleEmail}
            required
          />
        </label>
        <label>
          Select why you are contacting us:
          <select name="category" value={category} onChange={handleCategory}>
            <option value="general">General Contact</option>
            <option value="football">Football</option>
            <option value="handball">Handball</option>
            <option value="basketball">BasketBall</option>
            <option value="alpine">Alpine Skiing</option>
          </select>
        </label>
        <label>
          Message:
          <textarea
            name="message"
            value={message}
            maxLength={1000}
            rows={4}
            onChange={handleMessage}
            required></textarea>
        </label>
        <button type="submit"> {loading ? "Sending" : "Send"} </button>
      </form>

      {error && <p>{error}</p>}
    </>
  );
}
