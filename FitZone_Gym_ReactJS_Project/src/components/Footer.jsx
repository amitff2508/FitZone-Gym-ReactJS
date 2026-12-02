import { Link } from 'react-router-dom'
export default function Footer() {
  return <footer className="footer">
    <div><Link to="/" className="brand footer-brand"><span className="brand-icon">✚</span><span>Fit<span>Zone</span><small>TRAIN • TRANSFORM • THRIVE</small></span></Link><p>Build strength. Build confidence. Build a better you.</p></div>
    <div><h4>Quick Links</h4><Link to="/about">About us</Link><Link to="/classes">Our classes</Link><Link to="/trainers">Trainers</Link></div>
    <div><h4>Contact</h4><p>☎ +91 98765 43210</p><p>✉ info@fitzone.com</p><p>⌖ Your City, India</p></div>
    <div><h4>Opening Hours</h4><p>Monday – Saturday</p><p>5:00 AM – 10:00 PM</p><p>Sunday: 7:00 AM – 1:00 PM</p></div>
    <div className="copyright">© {new Date().getFullYear()} FitZone Gym. All rights reserved.</div>
  </footer>
}