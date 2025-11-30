import { useState } from "react";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("Message sent! (demo only)");

    // You can integrate WordPress API here
  };

  return (
    <div>

      <section className="bg-[url(/img/inner-banner.jpg)] bg-center h-80 bg-no-repeat bg-cover text-white px-6 text-center flex flex-col items-center justify-center">
        {/* <p className="text-md italic font-title max-w-2xl mx-auto">
          The divine glow of Shiva
        </p> */}
        <h1 className="text-2xl md:text-5xl font-bold mt-4 mb-4 font-title">Contact Us</h1>
      </section>

      <form
        onSubmit={handleSubmit}
        className="mt-8 bg-white shadow rounded-2xl space-y-6 py-5 px-6 max-w-6xl mx-2 md:mx-auto"
      >

        <div>
          {/* <label className="block mb-1 font-medium font-title">Your Name</label> */}
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            className="w-full p-3 rounded-lg bg-[var(--background)] font-body text-sm"
            onChange={handleChange}
            required
          />
        </div>

        <div>
          {/* <label className="block mb-1 font-medium font-title">Your Email</label> */}
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            className="w-full p-3 rounded-lg bg-[var(--background)] font-body text-sm"
            onChange={handleChange}
            required
          />
        </div>

        <div>
          {/* <label className="block mb-1 font-medium font-title">Message</label> */}
          <textarea
            name="message"
            placeholder="Write Message..."
            rows="3"
            className="w-full p-3 rounded-lg bg-[var(--background)] font-body text-sm"
            onChange={handleChange}
            required
          />
        </div>

        <button
          type="submit"
          className="inline-block px-6 py-2 rounded-full text-md font-title text-[#fff] font-medium bg-[var(--heading)] hover:bg-[var(--accent-primary)] transition"
        >
          Send Message
        </button>

        {status && <p className="text-green-600 mt-3">{status}</p>}
      </form>
    </div>
  );
}
