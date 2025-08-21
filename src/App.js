import React from "react";
import LinkButton from "./LinkButton";
import { FaInstagram, FaTelegram, FaPhoneAlt } from "react-icons/fa";
import './App.css';

function App() {
  const links = [
    { text: "اینستاگرام", url: "https://www.instagram.com/nooshin_mzg", icon: <FaInstagram /> },
    { text: "تلگرام", url: "https://t.me/NooshinGold1", icon: <FaTelegram /> },
    { text: "تماس با ما", url: "tel:09369089408", icon: <FaPhoneAlt /> },
  ];

  return (
    <div className="mobile-frame">
      <div className="left-bg" style={{backgroundImage: "url('/nooshin1.jpeg')"}}></div>
      <div className="right-bg">
        <img src="/logo.jpg" alt="logo" className="profile-img" />
        <h1 className="title">گالری طلا و جواهر آنلاین نوشین</h1>
        <div className="links-container">
          {links.map((link, index) => (
            <LinkButton key={index} text={link.text} url={link.url} icon={link.icon} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;