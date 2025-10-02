import React from "react";
import "./SocialCards.css";

const SocialCards = () => {
  const socials = [
    {
      title: "Join WhatsApp",
      desc: "Connect with our community directly on WhatsApp for quick updates.",
      btnText: "Join Now",
      btnClass: "whatsapp",
      link: "https://wa.me/919063210820",
      icon: "fab fa-whatsapp"
    },
    {
      title: "Follow on Instagram",
      desc: "Explore our latest collections, trends, and behind-the-scenes updates.",
      btnText: "Follow Us",
      btnClass: "instagram",
      link: "https://www.instagram.com/sns_fashions/",
      icon: "fab fa-instagram"
    },
    {
      title: "Connect on LinkedIn",
      desc: "Grow your network and stay updated with our professional journey.",
      btnText: "Connect",
      btnClass: "linkedin",
      link: "https://www.linkedin.com/in/sns-fashions-b45834382",
      icon: "fab fa-linkedin"
    },
    {
      title: "Join Facebook",
      desc: "Be part of our Facebook community and never miss an update.",
      btnText: "Join Page",
      btnClass: "facebook",
      link: "https://ww.facebook.com/Sns-fashions-Sns",
      icon: "fab fa-facebook"
    },
    {
      title: "Contact via Email",
      desc: "Have a question? Reach us via email for assistance anytime.",
      btnText: "Send Mail",
      btnClass: "email",
      link: "mailto:sns.fashions2025@gmail.com",
      icon: "fas fa-envelope"
    },
  ];

  return (
    <section id="Cards" className="social-section">
      <h2 className="social-title">Get Connected</h2>
      <div className="social-grid">
        {socials.map((item, index) => (
          <div key={index} className="social-card">
            <i className={`social-icon ${item.icon}`}></i>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
            <a href={item.link} target="_blank" rel="noopener noreferrer">
              <button className={`social-btn ${item.btnClass}`}>{item.btnText}</button>
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SocialCards;
