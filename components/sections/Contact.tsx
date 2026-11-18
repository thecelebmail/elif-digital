"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

type ContactFormData = {
  name: string;
  email: string;
  message: string;
  website?: string; // honeypot, must stay empty
};

type Status = {
  type: "idle" | "sending" | "success" | "error";
  text: string;
};

const inputClass =
  "w-full p-3 rounded bg-white/5 border border-white/10 focus:outline-none focus:ring-2 focus:ring-indigo-500";

export default function Contact() {
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>();
  const [status, setStatus] = useState<Status>({ type: "idle", text: "" });

  // Pricing buttons fire this event so the message can be pre-filled.
  useEffect(() => {
    const onSelectPlan = (e: Event) => {
      const plan = (e as CustomEvent<string>).detail;
      if (!getValues("message")?.trim()) {
        setValue("message", `Hi, I'm interested in the ${plan} plan. `);
      }
    };
    window.addEventListener("select-plan", onSelectPlan);
    return () => window.removeEventListener("select-plan", onSelectPlan);
  }, [getValues, setValue]);

  const onSubmit = async (data: ContactFormData) => {
    setStatus({ type: "sending", text: "Sending..." });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) throw new Error("Request failed");

      setStatus({
        type: "success",
        text: "Message sent. We will get back to you shortly.",
      });
      reset();
    } catch {
      setStatus({
        type: "error",
        text: "Your message could not be sent. Please try again or email info@elifdigital.co.za.",
      });
    }
  };

  return (
    <section
      id="contact"
      className="min-h-screen flex flex-col justify-center max-w-4xl mx-auto py-24 px-6 text-center scroll-mt-24"
    >
      <h2 className="text-4xl font-bold mb-8">Contact Us</h2>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-6 text-left"
        noValidate
      >
        <div>
          <label htmlFor="name" className="block text-sm text-gray-300 mb-2">
            Your name
          </label>
          <input
            id="name"
            autoComplete="name"
            className={inputClass}
            {...register("name", {
              required: "Please enter your name.",
              minLength: { value: 2, message: "Please enter your name." },
              maxLength: 100,
            })}
          />
          {errors.name && (
            <p className="mt-1 text-sm text-red-400">{errors.name.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="block text-sm text-gray-300 mb-2">
            Email address
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            className={inputClass}
            {...register("email", {
              required: "Please enter your email address.",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Please enter a valid email address.",
              },
              maxLength: 200,
            })}
          />
          {errors.email && (
            <p className="mt-1 text-sm text-red-400">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="message" className="block text-sm text-gray-300 mb-2">
            How can we help?
          </label>
          <textarea
            id="message"
            rows={5}
            className={inputClass}
            {...register("message", {
              required: "Please tell us how we can help.",
              minLength: {
                value: 10,
                message: "Please write at least 10 characters.",
              },
              maxLength: { value: 2000, message: "Maximum 2000 characters." },
            })}
          />
          {errors.message && (
            <p className="mt-1 text-sm text-red-400">
              {errors.message.message}
            </p>
          )}
        </div>

        {/* Honeypot: hidden from people, filled in by bots */}
        <input
          type="text"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
          {...register("website")}
        />

        <div className="text-center">
          <button
            type="submit"
            disabled={isSubmitting}
            className="bg-gradient-to-r from-indigo-500 to-purple-500 px-6 py-3 rounded-xl font-medium disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isSubmitting ? "Sending..." : "Send Message"}
          </button>
        </div>
      </form>

      <p
        role="status"
        aria-live="polite"
        className={`mt-4 text-sm ${
          status.type === "error"
            ? "text-red-400"
            : status.type === "success"
              ? "text-green-400"
              : "text-gray-400"
        }`}
      >
        {status.text}
      </p>
    </section>
  );
}
