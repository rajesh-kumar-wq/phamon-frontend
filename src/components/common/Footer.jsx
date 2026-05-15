export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="inner">
        <div>
          <h4>PHAMON</h4>
          <p style={{ color: 'rgba(255,255,255,.55)', fontSize: '.875rem', lineHeight: 1.6 }}>
            Uganda's trusted marketplace for genuine auto parts. Quality verified, fast delivery.
          </p>
        </div>
        <div>
          <h4>Company</h4>
          <a href="#">About Us</a>
          <a href="#">Careers</a>
          <a href="#">Blog</a>
          <a href="#">Contact</a>
        </div>
        <div>
          <h4>Legal</h4>
          <a href="#">Terms of Service</a>
          <a href="#">Privacy Policy</a>
          <a href="#">Returns Policy</a>
          <a href="#">Vendor Agreement</a>
        </div>
        <div>
          <h4>Support</h4>
          <a href="#">support@phamon.ug</a>
          <a href="#">+256 700 000 000</a>
          <a href="#">Help Center</a>
        </div>
      </div>
      <p className="copy">© {new Date().getFullYear()} PHAMON Automotives. All rights reserved.</p>
    </footer>
  )
}
