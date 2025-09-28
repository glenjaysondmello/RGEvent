"use client";

import { useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import emailjs from "@emailjs/browser";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaInstagram,
  FaFacebook,
  FaLinkedin,
} from "react-icons/fa";
import Input from "@/components/Input";
import Textarea from "@/components/Textarea";
import Button from "@/components/Button";
import { cn } from "@/lib/utils"; // utility for merging tailwind classes

const schema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Invalid email address"),
  address: z.string().optional(),
  message: z.string().min(1, "Message is required"),
});

type ContactFormInputs = z.infer<typeof schema>;

// Simple toast for feedback, could be replaced with a more robust library
const showToast = (message: string, type: "success" | "error") => {
  const toastContainer = document.getElementById("toast-container");
  if (!toastContainer) return;

  const toast = document.createElement("div");
  toast.className = cn(
    "fixed bottom-4 right-4 p-4 rounded-md shadow-lg text-white z-[1000]",
    type === "success" ? "bg-green-500" : "bg-red-500",
    "animate-fade-in"
  );
  toast.textContent = message;

  toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.classList.add("animate-slide-down"); // Animate out
    toast.addEventListener("animationend", () => toast.remove());
  }, 4000); // Duration
};

const ContactPage = () => {
  const formRef = useRef<HTMLFormElement>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormInputs>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: ContactFormInputs) => {
    try {
      if (!formRef.current) return;

      await emailjs.sendForm(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        formRef.current,
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
      );
      showToast("Message sent successfully!", "success");
      reset();
    } catch (error) {
      console.error(error);
      showToast("Failed to send message.", "error");
    }
  };

  return (
    <main className="min-h-screen pt-20">
      {" "}
      {/* pt-20 to account for fixed navbar */}
      <div className="container mx-auto px-4 py-10 mt-10">
        <h1 className="text-4xl md:text-5xl font-mono font-bold text-neutral-900 mb-4">
          Contact Us
        </h1>
        <p className="text-lg text-neutral-700 mb-8">
          We&apos;d love to hear from you. Please reach out through any of the
          following methods or fill out the form below.
        </p>

        <div className="flex flex-col md:flex-row gap-10 md:gap-20">
          <div className="flex-1 space-y-4">
            <div className="flex items-center space-x-3 text-neutral-700">
              <FaPhoneAlt className="text-accent" />
              <a
                href="tel:+97143386835"
                className="hover:text-primary transition-colors"
              >
                +971 4 338 6835
              </a>
            </div>
            <div className="flex items-center space-x-3 text-neutral-700">
              <FaEnvelope className="text-accent" />
              <a
                href="mailto:contact@yourdomain.com"
                className="hover:text-primary transition-colors"
              >
                contact@yourdomain.com
              </a>
            </div>
            <div className="flex space-x-4 pt-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <FaInstagram className="w-6 h-6 text-neutral-600 hover:text-primary transition-colors" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <FaFacebook className="w-6 h-6 text-neutral-600 hover:text-primary transition-colors" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <FaLinkedin className="w-6 h-6 text-neutral-600 hover:text-primary transition-colors" />
              </a>
            </div>
          </div>

          <form
            ref={formRef}
            onSubmit={handleSubmit(onSubmit)}
            className="flex-1 space-y-4"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="firstName"
                  className="block text-sm font-medium text-neutral-700 mb-1"
                >
                  First Name
                </label>
                <Input
                  id="firstName"
                  {...register("firstName")}
                  aria-invalid={errors.firstName ? "true" : "false"}
                  className={
                    errors.firstName
                      ? "border-error-600 focus:border-error-600 ring-error-300"
                      : ""
                  }
                />
                {errors.firstName && (
                  <p className="mt-1 text-sm text-error-600" role="alert">
                    {errors.firstName.message}
                  </p>
                )}
              </div>
              <div>
                <label
                  htmlFor="lastName"
                  className="block text-sm font-medium text-neutral-700 mb-1"
                >
                  Last Name
                </label>
                <Input
                  id="lastName"
                  {...register("lastName")}
                  aria-invalid={errors.lastName ? "true" : "false"}
                  className={
                    errors.lastName
                      ? "border-error-600 focus:border-error-600 ring-error-300"
                      : ""
                  }
                />
                {errors.lastName && (
                  <p className="mt-1 text-sm text-error-600" role="alert">
                    {errors.lastName.message}
                  </p>
                )}
              </div>
            </div>
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-neutral-700 mb-1"
              >
                Email
              </label>
              <Input
                id="email"
                type="email"
                {...register("email")}
                aria-invalid={errors.email ? "true" : "false"}
                className={
                  errors.email
                    ? "border-error-600 focus:border-error-600 ring-error-300"
                    : ""
                }
              />
              {errors.email && (
                <p className="mt-1 text-sm text-error-600" role="alert">
                  {errors.email.message}
                </p>
              )}
            </div>
            <div>
              <label
                htmlFor="address"
                className="block text-sm font-medium text-neutral-700 mb-1"
              >
                Address
              </label>
              <Input id="address" {...register("address")} />
            </div>
            <div>
              <label
                htmlFor="message"
                className="block text-sm font-medium text-neutral-700 mb-1"
              >
                Message
              </label>
              <Textarea
                id="message"
                {...register("message")}
                rows={5}
                aria-invalid={errors.message ? "true" : "false"}
                className={
                  errors.message
                    ? "border-error-600 focus:border-error-600 ring-error-300"
                    : ""
                }
              />
              {errors.message && (
                <p className="mt-1 text-sm text-error-600" role="alert">
                  {errors.message.message}
                </p>
              )}
            </div>
            <Button
              type="submit"
              variant="primary"
              isLoading={isSubmitting}
              className="w-full md:w-auto"
            >
              Send Message
            </Button>
          </form>
        </div>
      </div>
      <div id="toast-container"></div>
    </main>
  );
};

export default ContactPage;
