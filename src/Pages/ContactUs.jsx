import React, { useState } from "react";
import {
  FaFacebookF,
  FaGithub,
  FaLinkedinIn,
  FaInstagram,
} from "react-icons/fa";
import Logo from "../Components/NavbarComponents/Logo";
import { NavLink } from "react-router-dom";

const ContactUs = () => {
  const [message, setMessage] = useState("");

  const handleSendEmail = () => {
    window.location.href = `mailto:iamaman310@gmail.com?subject=Contact%20Regarding%20Resume%20Builder&body=${encodeURIComponent(
      message
    )}`;
  };

  return (
    <section className="h-[calc(100vh-70px)] border-t-2 border-blue-600 flex flex-col justify-between py-8 bg-gray-50">
      {/* Logo Section */}
      <div className="flex justify-center mb-6">
        <Logo />
      </div>

      {/* Content Wrapper */}
      <div className="flex justify-evenly items-start px-8 gap-6 flex-wrap">
        {/* Newsletter / Updates */}
        <div className="w-[38%] bg-white shadow-md rounded-lg p-6 flex flex-col justify-between h-[420px]">
          <header>
            <h1 className="font-semibold text-xl leading-relaxed text-blue-700">
              Contact Me Directly
            </h1>
            <p className="text-sm text-gray-600 mt-2">
              Have any questions or feedback? Send me a message below.
            </p>
          </header>

          <main className="mt-4 flex-1">
            <textarea
              rows="6"
              placeholder="Write your message here..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-md outline-none resize-none"
            ></textarea>

            <button
              onClick={handleSendEmail}
              className="bg-blue-600 py-3 px-6 text-white font-semibold mt-4 rounded-md hover:bg-blue-700 transition-all duration-200"
            >
              Send Message
            </button>
          </main>

          {/* SOCIAL ICONS */}
          <footer className="flex gap-3 mt-4">
            <a
              href="https://github.com/AmanArora-code"
              target="_blank"
              className="h-[38px] w-[38px] flex justify-center items-center bg-gray-100 rounded-full text-blue-600 hover:bg-blue-600 hover:text-white transition-all duration-200"
            >
              <FaGithub size={18} />
            </a>

            <a
              href="https://www.linkedin.com/in/aman-arora-dev/"
              target="_blank"
              className="h-[38px] w-[38px] flex justify-center items-center bg-gray-100 rounded-full text-blue-600 hover:bg-blue-600 hover:text-white transition-all duration-200"
            >
              <FaLinkedinIn size={18} />
            </a>

            <a
              href="https://www.instagram.com/_aroraji__/"
              target="_blank"
              className="h-[38px] w-[38px] flex justify-center items-center bg-gray-100 rounded-full text-blue-600 hover:bg-blue-600 hover:text-white transition-all duration-200"
            >
              <FaInstagram size={18} />
            </a>
          </footer>
        </div>

        {/* About Developer */}
        <div className="w-[25%] min-w-[260px] bg-white shadow-md rounded-lg p-6 flex flex-col h-[420px]">
          <h2 className="font-bold text-lg text-blue-700 mb-3">
            About the Developer
          </h2>
          <p className="text-sm text-gray-700 leading-relaxed">
            Hi, I'm <strong>Aman Arora</strong>, a MERN Stack Developer & Java
            DSA enthusiast.
            <br />
            <br />I created this Resume Builder to help students and job seekers
            create professional resumes quickly and beautifully — without any
            hassle.
          </p>

          <NavLink className="text-blue-600 font-semibold text-sm mt-4 hover:underline self-start">
            View My Portfolio →
          </NavLink>
        </div>

        {/* Contact Developer */}
        <div className="w-[30%] min-w-[300px] bg-white shadow-md rounded-lg p-6 flex flex-col h-[420px]">
          <div>
            <h2 className="font-bold text-lg text-blue-700 mb-3">Contact Me</h2>
            <p className="text-sm text-gray-700 mb-1">
              <strong>Name: </strong> Aman Arora
            </p>
            <p className="text-sm text-gray-700 mb-1">
              <strong>Email: </strong> iamaman310@gmail.com
            </p>
            <p className="text-sm text-gray-700 mb-1">
              <strong>Phone: </strong> +91 7985983701
            </p>
            <p className="text-sm text-gray-700">
              <strong>Location: </strong>Delhi, India
            </p>
          </div>

          {/* Map */}
          <div className="w-full h-[250px] mt-4 rounded-md overflow-hidden">
            <iframe
              title="Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14011.458097625733!2d77.28369385!3d28.639633149999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfb4fb3f3b3b9%3A0x97b2c1ba91980752!2sNirman%20Vihar%2C%20New%20Delhi%2C%20Delhi%20110092!5e0!3m2!1sen!2sin!4v1732879836000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactUs;
