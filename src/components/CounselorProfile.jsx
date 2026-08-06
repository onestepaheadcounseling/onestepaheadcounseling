import { Link } from 'react-router-dom'

function CounselorProfile({ service, firstName, lastName, title, specialties, quote, bio, image }) {
  return (
    <section id="counselor-profile">
      <div className="profile-inner">
        <div className="profile-text">
          <div style={{ textAlign: 'justify' }}>
            <p className="section-title">Our Services | {service}</p>
            <h1 className="profile-name">{firstName} <i>{lastName}</i></h1>
            <p className="profile-title">{title}</p>
            <p className="profile-specialties">{specialties.join(' | ')}</p>
          </div>
          {quote && <p className="profile-quote">"{quote}"</p>}
          <p className="profile-bio">{bio}</p>
        </div>

        <div className="profile-img-block">
          <div className="profile-img-frame">
            <img className="profile-img" src={image} alt={`${firstName} ${lastName}`} />
          </div>
          <Link to="/contact" className="round-button profile-cta">Get in Touch</Link>
        </div>
      </div>
    </section>
  )
}

export default CounselorProfile;
