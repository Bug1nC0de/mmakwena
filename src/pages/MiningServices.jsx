import { Link } from 'react-router-dom'
import { HiArrowRight, HiCheckCircle } from 'react-icons/hi'
import { GiMining } from 'react-icons/gi'
import miningServiceImg from '../assets/Mmakwena/mining-service.jpg'
import excavatorImg from '../assets/Mmakwena/excavator.jpg'
import adtImg from '../assets/Mmakwena/adt.webp'
import sideTippersImg from '../assets/Mmakwena/side_tippers.jpg'
import waterTankerImg from '../assets/Mmakwena/water_tanker.jpg'
import screensImg from '../assets/Mmakwena/screens.jpg'

function MiningServices() {
  const services = [
    {
      title: 'Load & Haul / Overburden Removal',
      description: 'Efficient load and haul operations for overburden removal and material movement using our fleet of excavators, ADTs, and tippers.',
    },
    {
      title: 'Excavation & Pit Development',
      description: 'Professional excavation and pit development services with experienced operators and heavy-duty equipment for all mining requirements.',
    },
    {
      title: 'Drill & Blast Support',
      description: 'Comprehensive drill and blast support services to ensure safe and efficient rock breaking operations on your mining site.',
    },
    {
      title: 'Earthmoving & Site Preparation',
      description: 'Complete earthmoving and site preparation solutions including clearing, grading, and levelling for mining operations.',
    },
    {
      title: 'Road Construction & Maintenance',
      description: 'Construction and ongoing maintenance of haul roads, access roads, and on-site road networks to support mining logistics.',
    },
    {
      title: 'Screening & Material Handling',
      description: 'Material screening, sorting, and handling services using mobile screens and material handling equipment for efficient processing.',
    },
  ]

  return (
    <>
      <div className="page-header">
        <div className="container">
          <h1>Mining Services</h1>
          <p>Comprehensive mining solutions delivered with safety, efficiency, and reliability</p>
          <div className="accent-line"></div>
        </div>
      </div>

      <section className="content-section">
        <div className="container">
          <div className="content-grid">
            <div className="content-text">
              <h2>Our Mining Expertise</h2>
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
              <ul className="feature-list">
                <li><HiCheckCircle className="check" /> Full compliance with mining safety standards</li>
                <li><HiCheckCircle className="check" /> Experienced and skilled operators</li>
                <li><HiCheckCircle className="check" /> Well-maintained, reliable equipment fleet</li>
                <li><HiCheckCircle className="check" /> Cost-effective project delivery</li>
              </ul>
            </div>
            <div className="content-image">
              <img src={miningServiceImg} alt="Mmakwena mining operations" />
            </div>
          </div>
        </div>
      </section>

      <section className="section section-light">
        <div className="container">
          <div className="section-header">
            <h2>Our Mining Services</h2>
            <p>Complete range of mining support services</p>
            <div className="accent-line"></div>
          </div>
          <div className="service-detail-list">
            {services.map(service => (
              <div key={service.title} className="service-detail-item">
                <HiCheckCircle className="icon" />
                <div>
                  <strong>{service.title}</strong>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="content-section">
        <div className="container">
          <div className="section-header">
            <h2>Services Detail</h2>
            <div className="accent-line"></div>
          </div>
          <div className="services-grid" style={{ marginTop: 30 }}>
            {services.map(service => (
              <div key={service.title} className="service-card">
                <div className="service-card-icon"><GiMining /></div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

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

      <section className="cta-section">
        <div className="container">
          <h2>Need Mining Support?</h2>
          <p>Contact us to discuss your mining project requirements and get a quote.</p>
          <Link to="/contact" className="btn btn-white">
            Get in Touch <HiArrowRight />
          </Link>
        </div>
      </section>
    </>
  )
}

export default MiningServices
