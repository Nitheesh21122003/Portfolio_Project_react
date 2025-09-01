import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, Github, Linkedin } from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      alert("Message sent successfully!");
      setFormData({ name: "", email: "", subject: "", message: "" });
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <section id="contact" className="py-20 bg-gray-100">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 text-indigo-600">
            Let’s Work Together
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Have a project in mind? I’d love to hear about it. Send me a message
            and let’s discuss how we can bring your ideas to life.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {/* Contact Info */}
          <div className="space-y-6">
  <div className="bg-white shadow-md rounded-xl p-6 hover:shadow-lg transition">
    <h3 className="text-xl font-semibold mb-2 text-indigo-700">Get in Touch</h3>
    <p className="text-gray-700 mb-4">
      Feel free to reach out through any of these channels
    </p>
    <ul className="space-y-4">
      <li className="flex items-center space-x-3">
        <Mail className="text-indigo-600" />
        <a
          href="mailto:nitheeshsivalingam1@gmail.com"
          className="text-gray-800 hover:text-indigo-600 transition"
        >
          nitheeshsivalingam1@gmail.com
        </a>
      </li>
      <li className="flex items-center space-x-3">
        <Phone className="text-indigo-600" />
        <a
          href="tel:+15551234567"
          className="text-gray-800 hover:text-indigo-600 transition"
        >
          +1 (555) 123-4567
        </a>
      </li>
      <li className="flex items-center space-x-3">
        <MapPin className="text-indigo-600" />
        <span className="text-gray-800">San Francisco, CA</span>
      </li>
    </ul>
  </div>

            {/* Social Links */}
            <div className="bg-white shadow-md rounded-xl p-6 hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">Follow Me</h3>
              <p className="text-gray-500 mb-4">
                Connect with me on social platforms
              </p>
              <div className="flex space-x-4">
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 bg-indigo-100 rounded-full hover:bg-indigo-600 hover:text-white transition"
                >
                  <Github size={20} />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 bg-indigo-100 rounded-full hover:bg-indigo-600 hover:text-white transition"
                >
                  <Linkedin size={20} />
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2 bg-white shadow-md rounded-xl p-8 hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-4">Send a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Your Name"
                  required
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Your Email"
                  required
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                />
              </div>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleInputChange}
                placeholder="Subject"
                required
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              />
              <textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Your Message..."
                rows="6"
                required
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              ></textarea>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 transition"
              >
                {isSubmitting ? (
                  "Sending..."
                ) : (
                  <>
                    <Send size={20} className="mr-2" /> Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
