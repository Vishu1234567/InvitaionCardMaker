
import { useEffect, useState } from 'react';
import './ModernLuxury.css';
import ScratchCard from '../../components/ScratchCard';

function ModernLuxury({ weddingDetails }) {
  const [timeLeft, setTimeLeft] = useState({
    days: '00',
    hours: '00',
    minutes: '00',
    seconds: '00'
  });

  useEffect(() => {
    const [timePart, period] = weddingDetails.weddingTime.split(' ');
    let [hours, minutes] = timePart.split(':').map(Number);

    if (period === 'PM' && hours !== 12) hours += 12;
    if (period === 'AM' && hours === 12) hours = 0;

    const target = new Date(
      `${weddingDetails.weddingDate}T${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:00`
    ).getTime();

    const updateCountdown = () => {
      const difference = target - Date.now();

      if (difference <= 0) {
        setTimeLeft({
          days: '00',
          hours: '00',
          minutes: '00',
          seconds: '00'
        });
        return;
      }

      setTimeLeft({
        days: String(Math.floor(difference / 86400000)).padStart(2, '0'),
        hours: String(Math.floor((difference / 3600000) % 24)).padStart(2, '0'),
        minutes: String(Math.floor((difference / 60000) % 60)).padStart(2, '0'),
        seconds: String(Math.floor((difference / 1000) % 60)).padStart(2, '0')
      });
    };

    updateCountdown();
    const timer = setInterval(updateCountdown, 1000);

    return () => clearInterval(timer);
  }, [weddingDetails.weddingDate, weddingDetails.weddingTime]);

  const getVenue = (venueId) =>
    weddingDetails.venues.find((venue) => venue.id === venueId);

  const formatDate = (date) =>
    new Date(`${date}T00:00:00`).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });

  return (
    <main className="luxury-page">

      {/* NAVIGATION */}
      <nav className="luxury-nav">
        <div className="luxury-brand">THE WEDDING</div>
        <a href="#luxury-events">CELEBRATIONS</a>
        <a href="#luxury-venues">LOCATIONS</a>
      </nav>

      {/* HERO */}
      <section className="luxury-hero">
        <div className="luxury-hero-overlay"></div>

        <div className="luxury-hero-content">
          <p className="luxury-eyebrow">
            TOGETHER WITH THEIR FAMILIES
          </p>

          <div className="luxury-gold-line"></div>

          <h1>
            {weddingDetails.groom}
            <span>&</span>
            {weddingDetails.bride}
          </h1>

          <p className="luxury-hero-subtitle">
            INVITE YOU TO CELEBRATE THEIR WEDDING
          </p>

          <div className="luxury-gold-line"></div>

          <a href="#luxury-events" className="luxury-outline-button">
            DISCOVER THE CELEBRATION
          </a>
        </div>
      </section>

      {/* SCRATCH CARD */}
      <ScratchCard
        weddingDate={weddingDetails.weddingDate}
        weddingTime={weddingDetails.weddingTime}
      />

      {/* INVITATION */}
      <section className="luxury-invitation">
        <p className="luxury-eyebrow">A CELEBRATION OF LOVE</p>
        <h2>A Beautiful Beginning</h2>
        <div className="luxury-gold-line"></div>
        <p>{weddingDetails.invitationMessage}</p>
      </section>

      {/* EVENTS */}
      <section className="luxury-events" id="luxury-events">
        <div className="luxury-section-heading">
          <p className="luxury-eyebrow">SAVE THE MOMENTS</p>
          <h2>Wedding Celebrations</h2>
          <div className="luxury-gold-line"></div>
        </div>

        <div className="luxury-event-grid">
          {weddingDetails.events.map((event, index) => {
            const venue = getVenue(event.venueId);

            return (
              <article className="luxury-event-card" key={event.id}>
                <span className="luxury-event-number">
                  0{index + 1}
                </span>

                <div className="luxury-event-icon">{event.icon}</div>

                <p className="luxury-eyebrow">THE OCCASION</p>

                <h3>{event.name}</h3>

                <div className="luxury-card-line"></div>

                <p>{formatDate(event.date)}</p>
                <p>{event.time}</p>

                {venue && (
                  <p className="luxury-event-location">
                    {venue.name}, {venue.location}
                  </p>
                )}
              </article>
            );
          })}
        </div>
      </section>

      {/* COUNTDOWN */}
      <section className="luxury-countdown">
        <p className="luxury-eyebrow">THE BIG DAY APPROACHES</p>
        <h2>Counting Down to Forever</h2>

        <div className="luxury-countdown-grid">
          {Object.entries(timeLeft).map(([label, value]) => (
            <div className="luxury-countdown-box" key={label}>
              <span>{value}</span>
              <small>{label}</small>
            </div>
          ))}
        </div>
      </section>

      {/* VENUES */}
      <section className="luxury-venues" id="luxury-venues">
        <div className="luxury-section-heading">
          <p className="luxury-eyebrow">JOIN US AT</p>
          <h2>Celebration Locations</h2>
          <div className="luxury-gold-line"></div>
        </div>

        <div className="luxury-venue-grid">
          {weddingDetails.venues
            .filter((venue) => venue.mapLink)
            .map((venue) => (
              <article className="luxury-venue-card" key={venue.id}>
                <span>✦</span>
                <h3>{venue.name}</h3>
                <p>{venue.location}</p>

                <a
                  href={venue.mapLink}
                  target="_blank"
                  rel="noreferrer"
                >
                  VIEW LOCATION
                </a>
              </article>
            ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="luxury-footer">
        <div className="luxury-gold-line"></div>
        <p>WITH LOVE AND GRATITUDE</p>
        <h2>{weddingDetails.groom} & {weddingDetails.bride}</h2>
        <span>✦</span>
        <small>MADE WITH LOVE</small>
      </footer>

    </main>
  );
}

export default ModernLuxury;
