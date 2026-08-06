import { Link } from 'react-router-dom'
import { scrollSmoothTo } from '../utils/scrollTo'

function Home() {
  return (
    <>
      <section id="hero">
        <div className="hero-inner">
          <div>
            <h1>A steadier ground for every season of life.</h1>
              <div className="round-button" onClick={() => scrollSmoothTo("our-story")}>Learn more</div>
          </div>
          <img id="hero-img" src="/images/leaf-vine.png" />
        </div>
      </section>

      <section id="our-story">
        <img className="our-story-img" src="/images/our-story.jpg" />
        <div className="text-block">
          <p className="section-title">Our Story</p>
          <p className="quote">Growth is not about becoming someone new—it's about becoming more of who you are capable of being, one lesson and one step at a time.</p>
          <p>We're two sisters who built this practice on one shared belief: that the right support at the right moment can change everything.</p>
          <p>Between us, we cover a lot of ground. One of us helps people find their footing through life's biggest changes. The other works with parents and kids to turn hard sessions into real, usable steps forward.</p>
          <p>We named this practice One Step Ahead because that's all any of us can do—take the next step.</p>
          <p>We're here to help you find it.</p>
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: '2em' }}>
            <Link className="round-button" to="/contact">Contact Us</Link>
          </div>
        </div>
      </section>

      <section id="our-services">
        <div className="section-header">
          <p className="section-title">Our Services</p>
          <h1>Explore Counseling Options<br/><i>Just for You</i></h1>
        </div>
        <div className="services-block">
          <div className="service-item">
            <div className="services-description">
              <h3>Therapy & Mental Health</h3>
              <p>Focused on your mental health and well being. Starting at $150.</p>
              <Link to="/services/therapy-counseling">Learn more {">"}</Link>
            </div>
            <div className="service-img-wrapper">
              <img className="service-img" src="/images/service-1.jpg" />
            </div>         
          </div>

          <div id="squiggle">
            <img src="/squiggle.svg" />
          </div>

          <div className="service-item">
            <div className="services-description">
              <h3>Academic Counseling</h3>
              <p>Resources and guided steps to achieving your goals. Starting at $150.</p>
              <Link to="/services/academic-counseling">Learn more {">"}</Link>
            </div>
            <div className="service-img-wrapper">
              <img className="service-img" src="/images/service-2.jpg" />
            </div>
          </div>

        </div>
      </section>
    </>
  )
}

export default Home
