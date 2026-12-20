import './App.css';
import { useState, useEffect } from 'react';
import { weddingDetails } from './weddingData';
import RoyalMaroon from './templates/RoyalMaroon/RoyalMaroon';
import IvoryElegance from './templates/IvoryElegance/IvoryElegance';
import FloralRomance from './templates/FloralRomance/FloralRomance';
import ModernLuxury from './templates/ModernLuxury/ModernLuxury';
import ScratchCard from './components/ScratchCard';

function convertTo24Hour(time) {
  const parts = time.split(' ');
  const timePart = parts[0];
  const period = parts[1];

  let timeValues = timePart.split(':');
  let hours = Number(timeValues[0]);
  let minutes = Number(timeValues[1]);

  if (period === 'PM' && hours !== 12) {
    hours = hours + 12;
  }

  if (period === 'AM' && hours === 12) {
    hours = 0;
  }

  return (
    String(hours).padStart(2, '0') +
    ':' +
    String(minutes).padStart(2, '0') +
    ':00'
  );
}


function WeddingCountdown({ weddingDate, weddingTime }) {
  const targetDate = new Date(
    `${weddingDate}T${convertTo24Hour(weddingTime)}`
  ).getTime();

  const calculateTime = () => {
    const now = new Date().getTime();
    const difference = targetDate - now;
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
      <h2>{weddingDetails.website.countdownHeading}</h2>
      <p>{weddingDetails.website.countdownMessage}</p>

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


function FloatingHearts() {
  const hearts = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    left: `${(i * 37 + 8) % 95}%`,
    size: `${16 + (i % 4) * 7}px`,
    duration: `${9 + (i % 5) * 2}s`,
    delay: `${-(i % 8) * 1.7}s`
  }));

  return (
    <div className="floating-hearts">
      {hearts.map((heart) => (
        <span
          key={heart.id}
          className="floating-heart"
          style={{
            left: heart.left,
            fontSize: heart.size,
            animationDuration: heart.duration,
            animationDelay: heart.delay
          }}
        >
          ♥
        </span>
      ))}
    </div>
  );
}



function App() {
  const [selectedTemplate, setSelectedTemplate] = useState('royalMaroon');
  const templateSelector = (
    <div style={{
      padding: '18px',
      background: '#f8f3e9',
      textAlign: 'center',
      borderBottom: '1px solid #d6c19a'
    }}>
      <label style={{ marginRight: '12px', fontWeight: '600' }}>
        Choose Wedding Template:
      </label>

      <select
        value={selectedTemplate}
        onChange={(e) => setSelectedTemplate(e.target.value)}
        style={{
          padding: '10px 14px',
          borderRadius: '6px',
          border: '1px solid #b99a62',
          cursor: 'pointer'
        }}
      >
        <option value="emerald">Royal Emerald</option>
        <option value="ivory">Ivory Elegance</option>
        <option value="royalMaroon">Royal Maroon</option>
        <option value="floral">Floral Romance</option>
        <option value="modernLuxury">Modern Luxury</option>
      </select>
    </div>
  );

  if (selectedTemplate === 'royalMaroon') {
    return (
      <>
        {templateSelector}
        <RoyalMaroon weddingDetails={weddingDetails} />
      </>
    );
  }

  if (selectedTemplate === 'ivory') {
    return (
      <>
        {templateSelector}
        <IvoryElegance weddingDetails={weddingDetails} />
      </>
    );
  }

  if (selectedTemplate === 'floral') {
    return (
      <>
        {templateSelector}
        <FloralRomance weddingDetails={weddingDetails} />
      </>
    );
  }

  if (selectedTemplate === 'modernLuxury') {
    return (
      <>
        {templateSelector}
        <ModernLuxury weddingDetails={weddingDetails} />
      </>
    );
  }

  // Original Royal Emerald design retained below

  return (
    <>
      {templateSelector}
      <div className="wedding-page">

        {/* Navigation */}
        <nav className="navbar">
          <h2>{weddingDetails.groom} & {weddingDetails.bride}</h2>
          <span>{weddingDetails.website.navbarSubtitle}</span>
        </nav>

        {/* Main Invitation */}
        <section className="hero">
          <div className="hero-image">
            <img
              src={weddingDetails.image}
              alt={`${weddingDetails.groom} and ${weddingDetails.bride}`}
            />
          </div>

          <div className="hero-content">
            <p className="hero-label">
              {weddingDetails.website.heroLabel}
            </p>

            <p className="welcome-text">
              {weddingDetails.website.welcomeText}
            </p>

            <h1>
              {weddingDetails.groom} <span>&</span> {weddingDetails.bride}
            </h1>

            <p className="invitation-text">
              {weddingDetails.invitationMessage}
            </p>



            <button className="invite-button">
              {weddingDetails.website.saveDateButton}
            </button>
          </div>
        </section>

        {/* Scratch to Reveal Wedding Date */}
        <ScratchCard
          weddingDate={weddingDetails.weddingDate}
          weddingTime={weddingDetails.weddingTime}
        />


        {/* Event Schedule */}
        <div className="section-divider">✦　❖　✦</div>


        <section className="events">
          <h2>{weddingDetails.website.eventsHeading}</h2>

          <div className="events-container">
            {weddingDetails.events.map((event) => (
              <div className="event-card" key={event.id}>
                <div className="event-icon">{event.icon}</div>

                <h3>{event.name}</h3>

                <p className="event-date">
                  {new Date(`${event.date}T00:00:00`).toLocaleDateString('en-GB', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric'
                  })}
                </p>

                <p className="event-day">
                  {new Date(`${event.date}T00:00:00`).toLocaleDateString('en-GB', {
                    weekday: 'long'
                  })}
                </p>
                <p>
                  {event.venueId
                    ? (() => {
                      const venue = weddingDetails.venues.find(
                        (venue) => venue.id === event.venueId
                      );
                      return venue
                        ? `${venue.name}, ${venue.location.split(',')[0]}`
                        : '';
                    })()
                    : event.venue}
                </p>

                {(event.type === 'wedding' || event.type === 'reception') && (
                  <button
                    type="button"
                    className="scroll-hint"
                    onClick={() => {
                      document.getElementById('venue-section')?.scrollIntoView({
                        behavior: 'smooth'
                      });
                    }}
                  >
                    <span>{weddingDetails.website.directionsLabel}</span>
                    <span className="down-arrow">↓</span>
                    <small>{weddingDetails.website.directionsHint}</small>
                  </button>
                )}
              </div>
            ))}
          </div>
        </section>




        <WeddingCountdown
          weddingDate={weddingDetails.weddingDate}
          weddingTime={weddingDetails.weddingTime}
        />




        {/* Venue */}

        <div className="section-divider">✦　❖　✦</div>
        <section className="venue" id="venue-section">
          <div className="venue-heading">
            <p className="welcome-text">
              {weddingDetails.website.venueWelcome}
            </p>

            <h2>{weddingDetails.website.venueHeading}</h2>

            <p>{weddingDetails.website.venueDescription}</p>
          </div>

          <div className="venue-container">

            {weddingDetails.venues
              .filter((venue) => venue.id === 1 || venue.id === 2)
              .map((venue) => (
                <div className="venue-card" key={venue.id}>
                  <div className="venue-icon">{venue.icon}</div>

                  <p className="venue-label">{venue.title}</p>

                  <h3>{venue.name}</h3>

                  <p className="venue-location">{venue.location}</p>

                  <a
                    href={venue.mapLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="map-button"
                  >
                    {venue.buttonLabel}
                  </a>
                </div>
              ))}

          </div>
        </section>



        {/* Footer */}
        <footer>
          {weddingDetails.website.footerText}
        </footer>

      </div>
    </>
  );
}

export default App;
