import React from "react";
import "../button.css"; export default function Contact() {
  return (
    <section id="contact" className="contact-section">


      <h2 className="contact-title">Contact</h2>
      <p className="contact-p">
        If you have any questions or inquiries, please don't hesitate to contact me.
      </p>

      

      <button onClick={() =>
          window.open(
            "https://mail.google.com/mail/?view=cm&fs=1&to=yossafwahpa73@gmail.com",
            "_blank"
          )
        } type="button" className="button" style={{ marginLeft: 20 }}>
        <span className="fold"></span>

        <div className="points_wrapper">
          <i className="point"></i>
          <i className="point"></i>
          <i className="point"></i>
          <i className="point"></i>
          <i className="point"></i>
          <i className="point"></i>
          <i className="point"></i>
          <i className="point"></i>
          <i className="point"></i>
          <i className="point"></i>
        </div>

        <span className="inner">
          <svg
            className="icon"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2.5"
          >
            <polyline points="13.18 1.37 13.18 9.64 21.45 9.64 10.82 22.63 10.82 14.36 2.55 14.36 13.18 1.37" />
          </svg>
              Send a quick email
        </span>
      </button>
    </section>
  );
}
