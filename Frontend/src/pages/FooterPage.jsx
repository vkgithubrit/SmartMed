// src/pages/FooterPage.jsx
import React from "react";
import { Link } from "react-router-dom";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

const FooterPage = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        {/* Brand */}
        <div className="site-footer__block">
          <h3 className="site-footer__brand">SmartMed</h3>
          <p className="site-footer__text">
            AI-powered multi-disease diagnostics for faster, safer, and more
            accurate clinical decisions.
          </p>
        </div>

        {/* Links */}
        <div className="site-footer__block">
          <h4 className="site-footer__title">Explore</h4>
          <ul className="site-footer__list">
            <li>
              <Link to="/" className="site-footer__link">
                Home
              </Link>
            </li>
            <li>
              <Link to="/predictors" className="site-footer__link">
                Predictors
              </Link>
            </li>
            <li>
              <Link to="/about" className="site-footer__link">
                About us
              </Link>
            </li>
          </ul>
        </div>

        {/* Support */}
        <div className="site-footer__block">
          <h4 className="site-footer__title">Support</h4>
          <ul className="site-footer__list">
            <li>
              <a
                href="mailto:support@smartmed.ai"
                className="site-footer__link"
              >
                support@smartmed.ai
              </a>
            </li>
            <li>
              <span className="site-footer__muted">
                Mon – Fri · 9:00 – 18:00 IST
              </span>
            </li>
          </ul>
        </div>

        {/* Social */}
        <div className="site-footer__block">
          <h4 className="site-footer__title">Connect</h4>
          <div className="site-footer__social">
            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>
            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </a>
            <a
              href="https://twitter.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Twitter"
            >
              <FaTwitter />
            </a>
          </div>
        </div>
      </div>

      <div className="site-footer__bottom">
        <span>© {year} SmartMed. All rights reserved.</span>
        <span className="site-footer__bottom-right">
          Built with ❤️ for smarter healthcare.
        </span>
      </div>
    </footer>
  );
};

export default FooterPage;
