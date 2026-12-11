import weddingCouple from './assets/wedding-couple.png';
import './App.css';
import { useState, useEffect } from 'react';



function WeddingCountdown() {
  const weddingDate = new Date("2027-02-28T00:00:00").getTime();

  const calculateTime = () => {
    const now = new Date().getTime();
    const difference = weddingDate - now;

    if (difference <= 0) {
      return {
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0
      };
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / (1000 * 60)) % 60),
      seconds: Math.floor((difference / 1000) % 60)
    };
  };

  const [time, setTime] = useState(calculateTime);

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(calculateTime());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="countdown">
      <p className="countdown-decoration">✦ ✧ ✦</p>
      <h2>The Big Day Awaits</h2>
      <p>Counting every moment until we say "I do"</p>

      <div className="countdown-container">
        <div className="countdown-box">
          <h3>{time.days}</h3>
          <span>Days</span>
        </div>

        <div className="countdown-box">
          <h3>{time.hours}</h3>
          <span>Hours</span>
        </div>

        <div className="countdown-box">
          <h3>{time.minutes}</h3>
          <span>Minutes</span>
        </div>

        <div className="countdown-box">
          <h3>{time.seconds}</h3>
          <span>Seconds</span>
        </div>
      </div>
    </section>
  );
}





function App() {
  return (
    <div className="wedding-page">

      {/* Navigation */}
      <nav className="navbar">
        <h2>InviteFlow</h2>
        <span>Wedding Invitation</span>
      </nav>

      {/* Main Invitation */}
      <section className="hero">
        <div className="hero-image">
          <img src={weddingCouple} alt="Vishal and Vaishnavi" />
        </div>

        <div className="hero-content">
          <p className="hero-label">THE WEDDING INVITATION</p>

          <p className="welcome-text">
            Together with our families
          </p>

          <h1>Vishal <span>&</span> Vaishnavi</h1>

          <p className="invitation-text">
            We joyfully invite you to celebrate
            the beginning of our forever.
          </p>

          <p className="hero-date">28 February 2027</p>
          <p className="hero-day">Sunday</p>

          <p className="venue-name">
            Ganraj Function Hall, Bhokar
          </p>

          <button className="invite-button">
            Save the Date
          </button>
        </div>
      </section>

      {/* Event Schedule */}
      <div className="section-divider">✦　❖　✦</div>


      <section className="events">
        <h2>Wedding Celebrations</h2>

        <div className="events-container">

          <div className="event-card">
            <div className="event-icon">🌼</div>
            <h3>Haldi Ceremony</h3>
            <p className="event-date">24 February 2027</p>
            <p className="event-day">Wednesday</p>
            <p>11:00 AM</p>
            <p>Home Sweet Home, Digras</p>
          </div>

          <div className="event-card">
            <div className="event-icon">🌿</div>
            <h3>Mehendi Ceremony</h3>
            <p className="event-date">26 February 2027</p>
            <p className="event-day">Friday</p>
            <p>7:00 PM</p>
            <p>Home Sweet Home, Digras</p>
          </div>

          <div className="event-card">
            <div className="event-icon">💍</div>
            <h3>Wedding Ceremony</h3>
            <p className="event-date">28 February 2027</p>
            <p className="event-day">Sunday</p>
            <p>11:00 AM</p>
            <p>Ganraj Function Hall, Bhokar</p>

            <div className="scroll-hint">
              <span>Get Directions</span>
              <span className="down-arrow">↓</span>
              <small>Scroll down to find venue locations</small>
            </div>
          </div>

          <div className="event-card">
            <div className="event-icon">✨</div>
            <h3>Reception</h3>
            <p className="event-date">2 March 2027</p>
            <p className="event-day">Tuesday</p>
            <p>8:00 PM</p>
            <p>Aayushaman Hall, Digras</p>

            <div className="scroll-hint">
              <span>Get Directions</span>
              <span className="down-arrow">↓</span>
              <small>Scroll down to find venue locations</small>
            </div>
          </div>

        </div>
      </section>




      <WeddingCountdown />

      {/* Venue */}

      <div className="section-divider">✦　❖　✦</div>
      <section className="venue">
        <div className="venue-heading">
          <p className="welcome-text">Celebrate With Us</p>
          <h2>Our Wedding Locations</h2>
          <p>We look forward to celebrating these special moments with you.</p>
        </div>

        <div className="venue-container">

          <div className="venue-card">
            <div className="venue-icon">💍</div>
            <p className="venue-label">THE WEDDING</p>
            <h3>Ganraj Function Hall</h3>
            <p className="venue-location">Bhokar, Maharashtra</p>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Ganraj+Function+Hall+Bhokar"
              target="_blank"
              rel="noopener noreferrer"
              className="map-button"
            >
              View Wedding Location
            </a>
          </div>

          <div className="venue-card">
            <div className="venue-icon">✨</div>
            <p className="venue-label">THE RECEPTION</p>
            <h3>Ayushaman Hall</h3>
            <p className="venue-location">Digras, Maharashtra</p>

            <a
              href="https://maps.app.goo.gl/c2qkWrucGmoa5hwaA"
              target="_blank"
              rel="noopener noreferrer"
              className="map-button"
            >
              View Reception Location
            </a>
          </div>

        </div>
      </section>



      {/* Footer */}
      <footer>
        Made with love by InviteFlow
      </footer>

    </div>
  );
}

export default App;
