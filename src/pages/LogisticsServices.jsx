import { Link } from 'react-router-dom'
import { HiArrowRight, HiCheckCircle } from 'react-icons/hi'
import logisticsImg from '../assets/Mmakwena/logistics_trukcs.avif'
import shuttleImg from '../assets/Mmakwena/shuttle.jpg'
import eventsImg from '../assets/Mmakwena/events.jpg'

function LogisticsServices() {
  return (
    <>
      <div className="page-header">
        <div className="container">
          <h1>Logistics, Shuttle Services &amp; Events</h1>
          <p>Reliable transport, logistics, and event management solutions</p>
          <div className="accent-line"></div>
        </div>
      </div>

      {/* Logistics */}
      <section className="content-section">
        <div className="container">
          <div className="content-grid">
            <div className="content-text">
              <h2>Logistics Solutions</h2>
              <p>
                We provide comprehensive logistics solutions to support mining operations
                and commercial transport needs. Our fleet and experienced team ensure
                reliable, on-time delivery of materials and equipment.
              </p>
              <p>
                From material transport to supply chain coordination, we handle the
                logistics so you can focus on your core operations.
              </p>
              <ul className="feature-list">
                <li><HiCheckCircle className="check" /> Material transport and delivery</li>
                <li><HiCheckCircle className="check" /> Supply chain coordination</li>
                <li><HiCheckCircle className="check" /> Fleet management and dispatch</li>
                <li><HiCheckCircle className="check" /> On-time, reliable service</li>
              </ul>
            </div>
            <div className="content-image">
              <img src={logisticsImg} alt="Mmakwena logistics fleet" />
            </div>
          </div>
        </div>
      </section>

      {/* Shuttle Services */}
      <section className="section section-light">
        <div className="container">
          <div className="content-grid reverse">
            <div className="content-text">
              <h2>Shuttle &amp; Transportation Services</h2>
              <p>
                Our shuttle and transportation services provide safe, comfortable, and
                reliable transport for personnel and groups. Whether it's daily mine-to-town
                transport or special event shuttles, we deliver dependable service.
              </p>
              <ul className="feature-list">
                <li><HiCheckCircle className="check" /> Personnel transportation</li>
                <li><HiCheckCircle className="check" /> Mine-to-town shuttle services</li>
                <li><HiCheckCircle className="check" /> Group and event transportation</li>
                <li><HiCheckCircle className="check" /> Safe and comfortable vehicles</li>
              </ul>
            </div>
            <div className="content-image">
              <img src={shuttleImg} alt="Mmakwena shuttle services" />
            </div>
          </div>
        </div>
      </section>

      {/* Events Management */}
      <section className="content-section">
        <div className="container">
          <div className="content-grid">
            <div className="content-text">
              <h2>Events Management</h2>
              <p>
                Our events management division handles the planning and execution of
                corporate events, conferences, and functions. We take care of every detail
                to ensure your event runs smoothly and professionally.
              </p>
              <ul className="feature-list">
                <li><HiCheckCircle className="check" /> Corporate events and conferences</li>
                <li><HiCheckCircle className="check" /> Event planning and coordination</li>
                <li><HiCheckCircle className="check" /> Venue sourcing and management</li>
                <li><HiCheckCircle className="check" /> End-to-end event logistics</li>
              </ul>
            </div>
            <div className="content-image">
              <img src={eventsImg} alt="Mmakwena events management" />
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <h2>Need Logistics or Event Support?</h2>
          <p>Let us handle the logistics while you focus on what matters most.</p>
          <Link to="/contact" className="btn btn-white">
            Get in Touch <HiArrowRight />
          </Link>
        </div>
      </section>
    </>
  )
}

export default LogisticsServices
