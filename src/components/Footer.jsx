import { Link } from 'react-router-dom'
import { HiPhone, HiMail, HiLocationMarker } from 'react-icons/hi'

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <h3>MMAKWENA <span className="accent">PROJECTS</span></h3>
            <p>
              A South African mining contractor specializing in bulk earthworks,
              load &amp; haul operations, and mining project support. Delivering reliable
              mining solutions with safety, efficiency, on schedule.
            </p>
          </div>
          <div>
            <h4>Services</h4>
            <ul>
              <li><Link to="/mining-services">Mining Services</Link></li>
              <li><Link to="/logistics-services">Logistics & Events</Link></li>
              <li><Link to="/ict-consulting">ICT & Governance</Link></li>
            </ul>
          </div>
          <div>
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul>
              <li><HiPhone style={{ verticalAlign: 'middle', marginRight: 6, color: '#E88A1A' }} /> +27 78 237 3840</li>
              <li><HiMail style={{ verticalAlign: 'middle', marginRight: 6, color: '#E88A1A' }} /> mmakwena.projects@gmail.com</li>
              <li><HiLocationMarker style={{ verticalAlign: 'middle', marginRight: 6, color: '#E88A1A' }} /> South Africa</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>&copy; {new Date().getFullYear()} Mmakwena Projects (Pty) Ltd. All rights reserved.</span>
          <span>Reg: 2015/329936/07</span>
        </div>
      </div>
    </footer>
  )
}

export default Footer
