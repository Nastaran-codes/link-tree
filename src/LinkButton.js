import React from "react";

export default function LinkButton({ text, url, icon }) {
  return (
    <a href={url} className="link-btn" target="_blank" rel="noopener noreferrer">
      {icon}
      {text}
    </a>
  );
}