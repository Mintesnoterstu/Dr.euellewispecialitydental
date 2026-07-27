"use client";

import { FormEvent, useState } from "react";
import toast from "react-hot-toast";
import { locations } from "@/lib/clinic";
import { services } from "@/lib/services";

type FormType = "contact" | "book";

type Props = {
  type: FormType;
};

const initialContact = {
  name: "",
  email: "",
  phone: "",
  branch: "",
  message: "",
};

const initialBook = {
  name: "",
  email: "",
  phone: "",
  branch: "",
  date: "",
  time: "",
  service: "",
  notes: "",
};

export function ClinicForm({ type }: Props) {
  const [loading, setLoading] = useState(false);
  const [contact, setContact] = useState(initialContact);
  const [book, setBook] = useState(initialBook);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);

    const payload =
      type === "contact"
        ? { type, ...contact }
        : { type, ...book, message: book.notes };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong. Please try again.");
      }

      toast.success(
        type === "book"
          ? "Appointment request sent! We'll confirm shortly."
          : "Message sent! We'll get back to you soon."
      );

      if (type === "contact") setContact(initialContact);
      else setBook(initialBook);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to send. Please call us."
      );
    } finally {
      setLoading(false);
    }
  }

  if (type === "contact") {
    return (
      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <label htmlFor="name" className="label-field">
            Name
          </label>
          <input
            id="name"
            required
            className="input-field"
            value={contact.name}
            onChange={(e) => setContact({ ...contact, name: e.target.value })}
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="email" className="label-field">
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              className="input-field"
              value={contact.email}
              onChange={(e) => setContact({ ...contact, email: e.target.value })}
            />
          </div>
          <div>
            <label htmlFor="phone" className="label-field">
              Phone
            </label>
            <input
              id="phone"
              type="tel"
              required
              className="input-field"
              value={contact.phone}
              onChange={(e) => setContact({ ...contact, phone: e.target.value })}
            />
          </div>
        </div>
        <div>
          <label htmlFor="branch" className="label-field">
            Branch Preference
          </label>
          <select
            id="branch"
            required
            className="input-field"
            value={contact.branch}
            onChange={(e) => setContact({ ...contact, branch: e.target.value })}
          >
            <option value="">Select a branch</option>
            {locations.map((location) => (
              <option key={location.id} value={location.shortName}>
                {location.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="message" className="label-field">
            Message
          </label>
          <textarea
            id="message"
            required
            rows={5}
            className="input-field resize-y"
            value={contact.message}
            onChange={(e) => setContact({ ...contact, message: e.target.value })}
          />
        </div>
        <button type="submit" disabled={loading} className="btn-primary w-full sm:w-auto">
          {loading ? "Sending..." : "Send Message"}
        </button>
      </form>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <label htmlFor="book-name" className="label-field">
          Name
        </label>
        <input
          id="book-name"
          required
          className="input-field"
          value={book.name}
          onChange={(e) => setBook({ ...book, name: e.target.value })}
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="book-email" className="label-field">
            Email
          </label>
          <input
            id="book-email"
            type="email"
            required
            className="input-field"
            value={book.email}
            onChange={(e) => setBook({ ...book, email: e.target.value })}
          />
        </div>
        <div>
          <label htmlFor="book-phone" className="label-field">
            Phone
          </label>
          <input
            id="book-phone"
            type="tel"
            required
            className="input-field"
            value={book.phone}
            onChange={(e) => setBook({ ...book, phone: e.target.value })}
          />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="book-branch" className="label-field">
            Branch
          </label>
          <select
            id="book-branch"
            required
            className="input-field"
            value={book.branch}
            onChange={(e) => setBook({ ...book, branch: e.target.value })}
          >
            <option value="">Select a branch</option>
            {locations.map((location) => (
              <option key={location.id} value={location.shortName}>
                {location.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="book-service" className="label-field">
            Service
          </label>
          <select
            id="book-service"
            required
            className="input-field"
            value={book.service}
            onChange={(e) => setBook({ ...book, service: e.target.value })}
          >
            <option value="">Select a service</option>
            {services.map((service) => (
              <option key={service.slug} value={service.title}>
                {service.title}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="book-date" className="label-field">
            Preferred Date
          </label>
          <input
            id="book-date"
            type="date"
            required
            className="input-field"
            value={book.date}
            onChange={(e) => setBook({ ...book, date: e.target.value })}
          />
        </div>
        <div>
          <label htmlFor="book-time" className="label-field">
            Preferred Time
          </label>
          <input
            id="book-time"
            type="time"
            required
            className="input-field"
            value={book.time}
            onChange={(e) => setBook({ ...book, time: e.target.value })}
          />
        </div>
      </div>
      <div>
        <label htmlFor="book-notes" className="label-field">
          Notes / Message
        </label>
        <textarea
          id="book-notes"
          rows={4}
          className="input-field resize-y"
          value={book.notes}
          onChange={(e) => setBook({ ...book, notes: e.target.value })}
        />
      </div>
      <button type="submit" disabled={loading} className="btn-primary w-full sm:w-auto">
        {loading ? "Submitting..." : "Request Appointment"}
      </button>
    </form>
  );
}
