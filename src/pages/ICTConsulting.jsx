import { Link } from 'react-router-dom'
import { HiArrowRight, HiCheckCircle } from 'react-icons/hi'
import ictImg from '../assets/Mmakwena/ict_consulting.jpg'
import governanceImg from '../assets/Mmakwena/corporate governance.jpg'
import advisoryImg from '../assets/Mmakwena/business-advisory-services.jpg'

function ICTConsulting() {
  return (
    <>
      <div className="page-header">
        <div className="container">
          <h1>ICT &amp; Corporate Governance Consulting</h1>
          <p>Professional consulting services for technology and governance excellence</p>
          <div className="accent-line"></div>
        </div>
      </div>

      {/* ICT Consulting */}
      <section className="content-section">
        <div className="container">
          <div className="content-grid">
            <div className="content-text">
              <h2>ICT Consulting Services</h2>
              <p>
                Our ICT consulting team helps businesses leverage technology to improve
                operations, enhance security, and drive digital transformation. We provide
                tailored solutions that align with your business objectives.
              </p>
              <ul className="feature-list">
                <li><HiCheckCircle className="check" /> IT strategy and planning</li>
                <li><HiCheckCircle className="check" /> Infrastructure assessment and optimization</li>
                <li><HiCheckCircle className="check" /> Cybersecurity and risk management</li>
                <li><HiCheckCircle className="check" /> Digital transformation consulting</li>
                <li><HiCheckCircle className="check" /> Systems integration and support</li>
              </ul>
            </div>
            <div className="content-image">
              <img src={ictImg} alt="ICT consulting services" />
            </div>
          </div>
        </div>
      </section>

      {/* Corporate Governance */}
      <section className="section section-light">
        <div className="container">
          <div className="content-grid reverse">
            <div className="content-text">
              <h2>Corporate Governance Consulting</h2>
              <p>
                We help organizations establish and maintain strong governance frameworks
                that ensure accountability, transparency, and compliance. Our consultants
                bring deep expertise in regulatory requirements and best practices.
              </p>
              <ul className="feature-list">
                <li><HiCheckCircle className="check" /> Governance framework development</li>
                <li><HiCheckCircle className="check" /> Regulatory compliance advisory</li>
                <li><HiCheckCircle className="check" /> Board and committee effectiveness</li>
                <li><HiCheckCircle className="check" /> Policy development and review</li>
                <li><HiCheckCircle className="check" /> Risk management and internal controls</li>
              </ul>
            </div>
            <div className="content-image">
              <img src={governanceImg} alt="Corporate governance consulting" />
            </div>
          </div>
        </div>
      </section>

      {/* Business Advisory */}
      <section className="content-section">
        <div className="container">
          <div className="content-grid">
            <div className="content-text">
              <h2>Business Advisory Services</h2>
              <p>
                Beyond ICT and governance, we offer strategic business advisory services
                to help organizations optimize processes, improve performance, and
                achieve sustainable growth.
              </p>
              <ul className="feature-list">
                <li><HiCheckCircle className="check" /> Business process optimization</li>
                <li><HiCheckCircle className="check" /> Strategic planning and execution</li>
                <li><HiCheckCircle className="check" /> Performance management</li>
                <li><HiCheckCircle className="check" /> Organizational development</li>
              </ul>
            </div>
            <div className="content-image">
              <img src={advisoryImg} alt="Business advisory services" />
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <h2>Need Professional Consulting?</h2>
          <p>Let our experts help you achieve governance excellence and technology optimization.</p>
          <Link to="/contact" className="btn btn-white">
            Get in Touch <HiArrowRight />
          </Link>
        </div>
      </section>
    </>
  )
}

export default ICTConsulting
