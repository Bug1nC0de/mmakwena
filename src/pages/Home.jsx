import { Link } from 'react-router-dom'
import { HiArrowRight, HiCheckCircle, HiEye, HiFlag, HiTruck, HiDesktopComputer } from 'react-icons/hi'
import { GiMining, GiEarthAmerica } from 'react-icons/gi'
import mainImg from '../assets/Mmakwena/main.jpg'
import excavatorImg from '../assets/Mmakwena/excavator.jpg'
import adtImg from '../assets/Mmakwena/adt.webp'
import sideTippersImg from '../assets/Mmakwena/side_tippers.jpg'
import waterTankerImg from '../assets/Mmakwena/water_tanker.jpg'
import screensImg from '../assets/Mmakwena/screens.jpg'
import truckLineupImg from '../assets/Mmakwena/truck_lineup.jpg'

function Home() {
  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <span className="hero-badge">Mining Contractors - South Africa</span>
            <h1>MMAKWENA <span className="accent">PROJECTS</span></h1>
            <p className="hero-subtitle">Professional Mining &amp; Project Specialists</p>
            <p>
              Delivering reliable mining solutions with safety, efficiency, on schedule.
              We provide reliable equipment and skilled operators to support mining operations across South Africa.
            </p>
            <div className="hero-buttons">
              <Link to="/mining-services" className="btn btn-primary">
                Our Services <HiArrowRight />
              </Link>
              <Link to="/contact" className="btn btn-outline">
                Contact Us
              </Link>
            </div>
          </div>
          <div className="hero-image">
            <div className="hero-image-wrapper">
              <img src={mainImg} alt="Mmakwena Projects mining operations" />
            </div>
            <div className="hero-stat">
              <strong>Since 2015</strong>
              <span>Trusted Mining Partner</span>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="section">
        <div className="container">
          <div className="about-grid">
            <div className="about-content">
              <h2>About Mmakwena Projects</h2>
              <p>
                Mmakwena Projects is a South African mining contractor specializing in
                bulk earthworks, load &amp; haul operations, and mining project support.
              </p>
              <p>
                We provide reliable equipment and skilled operators to support mining
                operations across South Africa. Our focus is on safe, efficient, and
                cost-effective project delivery while maintaining full compliance with
                mining safety standards.
              </p>
              <div className="about-stats">
                <div className="about-stat">
                  <strong>10+</strong>
                  <span>Years Experience</span>
                </div>
                <div className="about-stat">
                  <strong>100%</strong>
                  <span>Safety Compliant</span>
                </div>
                <div className="about-stat">
                  <strong>50+</strong>
                  <span>Projects Delivered</span>
                </div>
                <div className="about-stat">
                  <strong>24/7</strong>
                  <span>Operations Support</span>
                </div>
              </div>
            </div>
            <div className="about-image">
              <img src={truckLineupImg} alt="Mmakwena Projects truck fleet lineup" />
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section section-light">
        <div className="container">
          <div className="section-header">
            <h2>Our Vision &amp; Mission</h2>
            <div className="accent-line"></div>
          </div>
          <div className="vm-grid">
            <div className="vm-card">
              <h3><HiEye className="icon" /> Our Vision</h3>
              <p>
                To be the leading mining contractor in South Africa, recognized for delivering
                exceptional earthworks and mining support services with uncompromising safety
                standards and operational excellence.
              </p>
            </div>
            <div className="vm-card">
              <h3><HiFlag className="icon" /> Our Mission</h3>
              <p>
                To provide reliable, cost-effective mining solutions through skilled operators,
                well-maintained equipment, and a commitment to safety, efficiency, and on-time
                project delivery for our clients across the mining sector.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>Our Services</h2>
            <p>Comprehensive solutions across mining, logistics, and consulting</p>
            <div className="accent-line"></div>
          </div>
          <div className="services-grid">
            <Link to="/mining-services" className="service-card">
              <div className="service-card-icon"><GiMining /></div>
              <h3>Mining Services</h3>
              <p>
                Bulk earthworks, load &amp; haul operations, excavation, drill &amp; blast support,
                and complete mining project support.
              </p>
              <span className="learn-more">Learn More <HiArrowRight /></span>
            </Link>
            <Link to="/logistics-services" className="service-card">
              <div className="service-card-icon"><HiTruck /></div>
              <h3>Logistics, Shuttle &amp; Events</h3>
              <p>
                Material transport, logistics coordination, shuttle services,
                and professional events management.
              </p>
              <span className="learn-more">Learn More <HiArrowRight /></span>
            </Link>
            <Link to="/ict-consulting" className="service-card">
              <div className="service-card-icon"><HiDesktopComputer /></div>
              <h3>ICT &amp; Corporate Governance</h3>
              <p>
                ICT consulting, corporate governance advisory, and business
                process optimization services.
              </p>
              <span className="learn-more">Learn More <HiArrowRight /></span>
            </Link>
          </div>
        </div>
      </section>

      {/* Equipment */}
      <section className="section section-light">
        <div className="container">
          <div className="section-header">
            <h2>Equipment &amp; Capability</h2>
            <p>Our fleet supports high-volume material movement and mining production operations.</p>
            <div className="accent-line"></div>
          </div>
          <div className="equipment-grid">
            {[
              { name: 'Excavators (30-120 Ton)', img: excavatorImg },
              { name: "ADT's & Pickers", img: adtImg },
              { name: 'Side Tippers', img: sideTippersImg },
              { name: 'Water Tankers', img: waterTankerImg },
              { name: 'Screens & Material Handling', img: screensImg },
            ].map(item => (
              <div key={item.name} className="equipment-card">
                <div className="equipment-card-image">
                  <img src={item.img} alt={item.name} />
                </div>
                <h4>{item.name}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Experience */}
      <section className="section section-dark">
        <div className="container">
          <div className="section-header">
            <h2>Project Experience</h2>
            <p>Proven track record in delivering mining projects across South Africa</p>
            <div className="accent-line"></div>
          </div>
          <div className="experience-list">
            <div className="experience-item">
              <div className="icon"><HiCheckCircle /></div>
              <span>Bulk earthworks and load &amp; haul operations</span>
            </div>
            <div className="experience-item">
              <div className="icon"><HiCheckCircle /></div>
              <span>Mining site preparation and clearing</span>
            </div>
            <div className="experience-item">
              <div className="icon"><HiCheckCircle /></div>
              <span>Material transport and logistics support</span>
            </div>
            <div className="experience-item">
              <div className="icon"><HiCheckCircle /></div>
              <span>Road construction and maintenance</span>
            </div>
            <div className="experience-item">
              <div className="icon"><HiCheckCircle /></div>
              <span>Screening and material handling</span>
            </div>
            <div className="experience-item">
              <div className="icon"><HiCheckCircle /></div>
              <span>Drill and blast support operations</span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="container">
          <h2>Ready to Work Together?</h2>
          <p>Get in touch with us to discuss your mining project requirements.</p>
          <Link to="/contact" className="btn btn-white">
            Contact Us <HiArrowRight />
          </Link>
        </div>
      </section>
    </>
  )
}

export default Home
