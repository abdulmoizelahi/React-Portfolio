import React, { useEffect, useState } from "react";
import "./Contact.css";
import { IoIosMail } from "react-icons/io";
import { SlLocationPin } from "react-icons/sl";
import { FaWhatsapp } from "react-icons/fa";

const contactItems = [
  {
    icon: <IoIosMail />,
    label: "Email",
    value: "moizelahi02@gmail.com",
    link: "mailto:moizelahi02@gmail.com",
  },
  {
    icon: <SlLocationPin />,
    label: "Location",
    value: "Karachi, Pakistan",
  },
  {
    icon: <FaWhatsapp />,
    label: "WhatsApp",
    value: "+92 335 5100149",
    link: "https://wa.me/923355100149",
  },
];

const socialLinks = [
  { name: "GitHub", link: "https://github.com/abdulmoizelahi" },
  {
    name: "LinkedIn",
    link: "https://www.linkedin.com/in/moiz-elahi-a78b252ba/",
  },
];

const Contact = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className={`contact-wrapper ${isVisible ? "visible" : ""}`}>
      <div className="contact-header">
        <h1 className="contact-heading">Let's Connect</h1>
        <p className="contact-intro">
          I love collaborating on innovative projects or exploring new
          opportunities. Feel free to reach out for a chat, a project proposal,
          or professional inquiry!
        </p>
      </div>

      <div className="contact-cards">
        {contactItems.map((item, idx) => (
          <div key={idx} className="contact-card">
            <span className="card-icon">{item.icon}</span>
            {item.link ? (
              <a
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="card-link"
              >
                {item.value}
              </a>
            ) : (
              <span className="card-text">{item.value}</span>
            )}
          </div>
        ))}
      </div>

      <div className="social-links">
        {socialLinks.map((social, idx) => (
          <a
            key={idx}
            href={social.link}
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
          >
            {social.name}
          </a>
        ))}
      </div>
    </section>
  );
};

export default Contact;
