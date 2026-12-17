
import { useEffect, useState } from 'react';
import './RoyalMaroon.css';

function RoyalMaroon({ weddingDetails }) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  const weddingDate = new Date(
    `${weddingDetails.weddingDate}T11:00:00`
  );

  useEffect(() => {
    const updateCountdown = () => {
      const difference = weddingDate.getTime() - Date.now();
      const remaining = Math.max(0, difference);

      setTimeLeft({
        days: Math.floor(remaining / (1000 * 60 * 60 * 24)),
        hours: Math.floor((remaining / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((remaining / (1000 * 60)) % 60),
        seconds: Math.floor((remaining / 1000) % 60)
      });
    };

    updateCountdown();
    const timer = setInterval(updateCountdown, 1000);

    return () => clearInterval(timer);
  }, [weddingDetails.weddingDate]);

  const formatDate = (date) => {
    const [year, month, day] = date.split('-');
    return new Date(Number(year), Number(month) - 1, Number(day))
      .toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      });
  };

  const getVenue = (venueId) =>
    weddingDetails.venues.find((venue) => venue.id === venueId);

  return (
    <main className="royal-page">

      {/* TOP INVITATION STRIP */}
      <div className="royal-top-strip">
        <span>✦</span>
        <p>॥ श्री गणेशाय नमः ॥</p>
        <span>✦</span>
      </div>

      {/* ROYAL HERO */}
      <section className="royal-hero">
        <div className="royal-hero-pattern"></div>

        <div className="royal-arch">
          <div className="royal-hero-content">
            <p className="royal-small-label">
              A ROYAL CELEBRATION OF LOVE
            </p>

            <div className="royal-hero-symbol">❀</div>

            <p className="royal-blessing">
              Together with our families
            </p>

            <h1>
              {weddingDetails.groom}
              <span>&</span>
              {weddingDetails.bride}
            </h1>

            <div className="royal-divider">
              <span>✦</span>
            </div>

            <p className="royal-hero-invitation">
              Request the pleasure of your company
              as they begin their beautiful journey together.
            </p>

            <div className="royal-hero-date">
              <span>{formatDate(weddingDetails.weddingDate)}</span>
              <span className="royal-date-dot">✦</span>
              <span>{weddingDetails.weddingTime}</span>
            </div>

            <a href="#royal-events" className="royal-gold-button">
              Explore The Celebrations
            </a>
          </div>
        </div>

        <div className="royal-hero-photo">
          <img
            src={weddingDetails.image}
            alt={`${weddingDetails.groom} and ${weddingDetails.bride}`}
          />
          <span className="royal-photo-caption">
            A journey of forever
          </span>
        </div>
      </section>

      {/* INVITATION MESSAGE */}
      <section className="royal-invitation">
        <div className="royal-section-ornament">❧ ✦ ❧</div>

        <p className="royal-section-kicker">WITH LOVE AND BLESSINGS</p>

        <h2>
          Two Hearts,
          <em> One Beautiful Promise</em>
        </h2>

        <p className="royal-invitation-message">
          {weddingDetails.invitationMessage}
        </p>

        <div className="royal-section-ornament">❧ ✦ ❧</div>
      </section>

      {/* CELEBRATION EVENTS */}
      <section className="royal-events" id="royal-events">
        <div className="royal-section-heading">
          <p>THE WEDDING FESTIVITIES</p>
          <h2>Our Celebrations</h2>
          <span>Every moment, a memory to cherish</span>
        </div>

        <div className="royal-event-grid">
          {weddingDetails.events.map((event, index) => {
            const venue = getVenue(event.venueId);

            return (
              <article className="royal-event-card" key={event.id}>
                <div className="royal-event-top">
                  <span className="royal-event-number">
                    0{index + 1}
                  </span>
                  <span className="royal-event-icon">
                    {event.icon}
                  </span>
                </div>

                <div className="royal-event-decoration">✦</div>

                <h3>{event.name}</h3>

                <p className="royal-event-date">
                  {formatDate(event.date)}
                </p>

                <p className="royal-event-time">{event.time}</p>

                {venue && (
                  <p className="royal-event-venue">
                    {venue.name}, {venue.location}
                  </p>
                )}

                <div className="royal-card-bottom">❧</div>
              </article>
            );
          })}
        </div>
      </section>

      {/* COUNTDOWN */}
      <section className="royal-countdown">
        <p className="royal-section-kicker">THE BIG DAY APPROACHES</p>

        <h2>Until Forever Begins</h2>

        <div className="royal-countdown-grid">
          {[
            ['Days', timeLeft.days],
            ['Hours', timeLeft.hours],
            ['Minutes', timeLeft.minutes],
            ['Seconds', timeLeft.seconds]
          ].map(([label, value]) => (
            <div className="royal-countdown-card" key={label}>
              <span>{String(value).padStart(2, '0')}</span>
              <small>{label}</small>
            </div>
          ))}
        </div>

        <div className="royal-section-ornament">✦</div>
      </section>

      {/* VENUES */}
      <section className="royal-venues">
        <div className="royal-section-heading">
          <p>JOIN US AT THESE SPECIAL PLACES</p>
          <h2>Wedding Destinations</h2>
          <span>We cannot wait to celebrate with you</span>
        </div>

        <div className="royal-venue-grid">
          {weddingDetails.venues
            .filter((venue) => venue.mapLink)
            .map((venue, index) => (
              <article className="royal-venue-card" key={venue.id}>
                <div className="royal-venue-ornament">❖</div>

                <span className="royal-venue-label">
                  {venue.title || 'CELEBRATION VENUE'}
                </span>

                <h3>{venue.name}</h3>

                <p>{venue.location}</p>

                <a
                  href={venue.mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="royal-map-button"
                >
                  View Location <span>↗</span>
                </a>

                <span className="royal-venue-number">
                  0{index + 1}
                </span>
              </article>
            ))}
        </div>
      </section>

      {/* FINAL GREETING */}
      <footer className="royal-footer">
        <div className="royal-footer-ornament">✧ ❀ ✧</div>

        <p>YOUR PRESENCE IS OUR PRESENT</p>

        <h2>
          {weddingDetails.groom}
          <span> & </span>
          {weddingDetails.bride}
        </h2>

        <p className="royal-footer-date">
          {formatDate(weddingDetails.weddingDate)}
        </p>

        <div className="royal-footer-bottom">
          Made with love ♥
        </div>
      </footer>

    </main>
  );
}

export default RoyalMaroon;
