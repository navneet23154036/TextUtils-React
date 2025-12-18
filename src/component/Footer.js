import React from "react";
import { Link } from "react-router-dom";

export default function Footer({ mode }) {
  const textColor = mode === "dark" ? "text-light" : "text-dark";
  const bgColor = mode === "dark" ? "#020617" : "#f1f5f9";

  return (
    <footer
      className={`mt-auto pt-4 pb-3 ${textColor}`}
      style={{ backgroundColor: bgColor }}
    >
      <div className="container">
        <div className="row text-center text-md-start align-items-center">

          {/* 🔹 BRAND */}
          <div className="col-md-4 mb-3">
            <h5 className="fw-bold">TextUtils</h5>
            <p className="small">
              Smart text tools for developers & writers.
            </p>
          </div>

          {/* 🔹 QUICK LINKS */}
          <div className="col-md-4 mb-3">
            <h6 className="fw-semibold">Quick Links</h6>
            <ul className="list-unstyled">
              <li>
                <Link className={`text-decoration-none ${textColor}`} to="/">
                  Home
                </Link>
              </li>
              <li>
                <Link className={`text-decoration-none ${textColor}`} to="/about">
                  About
                </Link>
              </li>
               
            </ul>
          </div>

          {/* 🔹 SOCIAL ICONS */}
          <div className="col-md-4 mb-3 text-md-end">
            <h6 className="fw-semibold">Follow Me</h6>

            <div className="d-flex justify-content-center justify-content-md-end gap-3 fs-5">
              <a href="https://github.com" target="_blank" rel="noreferrer" className={textColor}>
                <i className="bi bi-github"></i>
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className={textColor}>
                <i className="bi bi-linkedin"></i>
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className={textColor}>
                <i className="bi bi-twitter-x"></i>
              </a>
            </div>
          </div>
        </div>

        <hr />

        {/* 🔹 COPYRIGHT */}
        <p className="text-center small mb-0">
          © {new Date().getFullYear()} TextUtils — Made with ❤️
        </p>
      </div>
    </footer>
  );
}

