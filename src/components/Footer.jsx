export default function Footer() {
  return (
    <footer>
      <div className="footer-top-bar"></div>

      <img src="/images/logo.png" alt="Building in Kenya" className="footer-logo-full" />

      <div className="footer-content">
        <div className="footer-brand">
          <p>Building in Kenya is a real estate developers' toolkit bridging knowledge gaps in Kenya's built environment.</p>
        </div>

        <div className="footer-columns">
          <div className="footer-column">
            <h4>ABOUT</h4>
            <ul>
              <li><a href="/">About the Book</a></li>
              <li><a href="/authors">About the Authors</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4>RESOURCES</h4>
            <ul>
              <li><a href="/mjengo">Mjengo Stories & Webinars</a></li>
              <li><a href="/buy">Where to Buy</a></li>
              <li><a href="/testimonials">Testimonials & Partners</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4>CONTACT</h4>
            <ul>
              <li>📍 Nairobi, Kenya</li>
              <li>✉️ <a href="mailto:info@buildinginkenya.com">info@buildinginkenya.com</a></li>
            </ul>
          </div>
        </div>

        <div className="social-icons">
          <a href="https://twitter.com/buildinginke" target="_blank" rel="noopener noreferrer"><i className="fab fa-twitter"></i></a>
          <a href="https://web.facebook.com/BuildinginKE" target="_blank" rel="noopener noreferrer"><i className="fab fa-facebook"></i></a>
          <a href="https://www.tiktok.com/@buildinginke" target="_blank" rel="noopener noreferrer"><i className="fab fa-tiktok"></i></a>
          <a href="https://www.instagram.com/buildinginke/" target="_blank" rel="noopener noreferrer"><i className="fab fa-instagram"></i></a>
          <a href="https://www.youtube.com/channel/UCaUQv2QQKC0OL_Uod7KwfFg" target="_blank" rel="noopener noreferrer"><i className="fab fa-youtube"></i></a>
          <a href="https://www.linkedin.com/company/buildinginke/" target="_blank" rel="noopener noreferrer"><i className="fab fa-linkedin"></i></a>
        </div>

        <div className="copyright">
          © 2026 Building in Kenya. All rights reserved.
        </div>
      </div>
    </footer>
  )
}