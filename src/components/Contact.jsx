import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

export default function Contact() {
  const formRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus("");

    emailjs
      .sendForm(
        "service_sdmqjpo",
        "template_lop7nxq",
        formRef.current,
        "uYjq2ezZ4dUq2WJ9r"
      )
      .then(() => {
        setStatus("Message sent successfully!");
        formRef.current.reset();
      })
      .catch(() => {
        setStatus("Failed to send message. Please try again.");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <section id="contact" className="w-full border-b border-gray-800">
      <div className="max-w-375 mx-auto px-4 sm:px-6 md:px-10 py-14">
        <div className="w-full sm:w-[90%] md:w-[70%] lg:w-[40%] mx-auto">
          {/* Heading */}
          <div className="text-center mb-8">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-[#C3DAF3]">
              How can I help you?
            </h1>
            <p className="text-gray-400 mt-2">
              Let's Create Something Amazing Together!
            </p>
          </div>

          {/* Form */}
          <form
            ref={formRef}
            onSubmit={sendEmail}
            className="flex flex-col gap-5 text-[#C3DAF3]"
          >
            <input
              type="text"
              name="name"
              placeholder="Name"
              required
              className="p-3 rounded-md border shadow-lg focus:ring-1 focus:ring-gray-300"
            />

            <input
              type="email"
              name="email"
              placeholder="Email"
              required
              className="p-3 rounded-md border shadow-lg focus:ring-1 focus:ring-gray-300"
            />

            <input
              type="text"
              name="subject"
              placeholder="Subject"
              required
              className="p-3 rounded-md border shadow-lg focus:ring-1 focus:ring-gray-300"
            />

            <textarea
              name="message"
              rows="5"
              placeholder="Message"
              required
              className="p-3 rounded-md border shadow-lg focus:ring-1 focus:ring-gray-300"
            />

            {/* Button */}
            <button
              type="submit"
              disabled={loading}
              className={`px-6 py-3 rounded-xl font-medium transition
                ${
                  loading
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-[#C3DAF3] hover:bg-[#768a9ee3] text-black"
                }
              `}
            >
              {loading ? "Sending..." : "Send message"}
            </button>

            {/* Status Message */}
            {status && (
              <p className="text-center text-sm mt-2 text-[#999]">{status}</p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
