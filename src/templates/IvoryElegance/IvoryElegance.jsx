import { useEffect, useState } from 'react';
import './IvoryElegance.css';
import ScratchCard from '../../components/ScratchCard';

function formatDate(date) {
  return new Date(`${date}T00:00:00`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
}

function getWeekday(date) {
  return new Date(`${date}T00:00:00`).toLocaleDateString('en-GB', {
    weekday: 'long'
  });
}

function getVenue(details, venueId) {
  return details.venues.find((venue) => venue.id === venueId);
}

function convertTo24Hour(time) {
  const [timePart, period] = time.split(' ');
  let [hours, minutes] = timePart.split(':').map(Number);

  if (period === 'PM' && hours !== 12) hours += 12;
  if (period === 'AM' && hours === 12) hours = 0;

  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:00`;
}

function WeddingCountdown({ weddingDate, weddingTime }) {
  const calculateTime = () => {
    const target = new Date(
      `${weddingDate}T${convertTo24Hour(weddingTime)}`
    ).getTime();

    const difference = target - Date.now();

    if (difference <= 0) {
      return [0, 0, 0, 0];
    }

    return [
      Math.floor(difference / 86400000),
      Math.floor((difference / 3600000) % 24),
      Math.floor((difference / 60000) % 60),
      Math.floor((difference / 1000) % 60)
    ];
  };

  const [time, setTime] = useState(calculateTime);

  useEffect(() => {
    const timer = setInterval(() => setTime(calculateTime()), 1000);
    return () => clearInterval(timer);
  }, [weddingDate, weddingTime]);

  const labels = ['Days', 'Hours', 'Minutes', 'Seconds'];

  return (
    <section className="ivory-countdown">
      <p className="ivory-eyebrow">THE MOMENT WE HAVE BEEN WAITING FOR</p>
      <h2>Our Forever Begins In</h2>

      <div className="ivory-countdown-row">
        {time.map((value, index) => (
          <div className="ivory-countdown-item" key={labels[index]}>
            <span>{String(value).padStart(2, '0')}</span>
            <small>{labels[index]}</small>
          </div>
        ))}
      </div>
    </section>
  );
}

function IvoryElegance({ weddingDetails }) {
  const details = weddingDetails;

  const weddingEvent = details.events.find(
    (event) => event.type === 'wedding'
  );

  const weddingVenue = weddingEvent
    ? getVenue(details, weddingEvent.venueId)
    : null;

  return (
    <main className="ivory-page">

      {/* Editorial Header */}
      <header className="ivory-header">
        <div className="ivory-header-ornament">✧</div>
        <p>AN INVITATION TO CELEBRATE LOVE</p>
        <h2>{details.groom} <span>&</span> {details.bride}</h2>
      </header>

      {/* Editorial Hero */}
      <section className="ivory-hero">

        <div className="ivory-hero-copy">
          <p className="ivory-eyebrow">TOGETHER WITH OUR FAMILIES</p>

          <h1>
            A beautiful
            <em>beginning.</em>
          </h1>

          <div className="ivory-gold-line"></div>

          <p className="ivory-hero-message">
            {details.invitationMessage}
          </p>

          <div className="ivory-hero-names">
            <span>{details.groom}</span>
            <span className="ivory-ampersand">&</span>
            <span>{details.bride}</span>
          </div>

          <div className="ivory-surprise">
            <span className="ivory-surprise-line"></span>
            <span className="ivory-surprise-icon">✧</span>
            <p>A LITTLE SURPRISE AWAITS</p>
            <span className="ivory-surprise-text">
              Scratch below to discover our special day
            </span>
           
          </div>

        </div>

        <div className="ivory-hero-visual">
          <div className="ivory-photo-frame">
            <img
              src={details.image}
              alt={`${details.groom} and ${details.bride}`}
            />
          </div>
          <span className="ivory-photo-caption">
            A LOVE STORY, FOREVER
          </span>
          <span className="ivory-photo-number">01</span>
        </div>

        <div className="ivory-hero-bottom">
          <span>EST. 2027</span>
          <span>✧</span>
          <span>THE WEDDING CELEBRATION</span>
        </div>
      </section>

      {/* SCRATCH TO REVEAL WEDDING DATE */}
      <ScratchCard
        weddingDate={details.weddingDate}
        weddingTime={details.weddingTime}
      />

      {/* Invitation Statement */}
      <section className="ivory-quote-section">
        <span className="ivory-quote-symbol">“</span>
        <p>
          Two hearts, one beautiful journey,
          <em> and a lifetime of memories to create.</em>
        </p>
        <span className="ivory-quote-decoration">✦</span>
      </section>

      {/* Wedding Events */}
      <section className="ivory-events">
        <div className="ivory-section-heading">
          <p className="ivory-eyebrow">THE CELEBRATIONS</p>
          <h2>Moments to Remember</h2>
          <p>Every celebration tells a part of our story.</p>
        </div>

        <div className="ivory-event-list">
          {details.events.map((event, index) => {
            const venue = getVenue(details, event.venueId);

            return (
              <article className="ivory-event-row" key={event.id}>
                <div className="ivory-event-number">
                  0{index + 1}
                </div>

                <div className="ivory-event-icon">
                  {event.icon}
                </div>

                <div className="ivory-event-details">
                  <span className="ivory-event-label">
                    CELEBRATION {index + 1}
                  </span>
                  <h3>{event.name}</h3>
                  <p>
                    {venue
                      ? `${venue.name}, ${venue.location}`
                      : event.venue || ''}
                  </p>
                </div>

                <div className="ivory-event-date">
                  <strong>{formatDate(event.date)}</strong>
                  <span>{getWeekday(event.date)}</span>
                  <span>{event.time}</span>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Countdown */}
      <WeddingCountdown
        weddingDate={details.weddingDate}
        weddingTime={details.weddingTime}
      />

      {/* Wedding Locations */}
      <section className="ivory-venues">
        <div className="ivory-section-heading">
          <p className="ivory-eyebrow">WE WOULD LOVE TO SEE YOU</p>
          <h2>Find Your Way to Us</h2>
          <p>Join us at these special places as we celebrate together.</p>
        </div>

        <div className="ivory-venue-list">
          {details.venues
            .filter((venue) => venue.id === 1 || venue.id === 2)
            .map((venue, index) => (
              <article className="ivory-venue-card" key={venue.id}>
                <div className="ivory-venue-number">0{index + 1}</div>
                <div className="ivory-venue-content">
                  <span>{venue.title}</span>
                  <h3>{venue.name}</h3>
                  <p>{venue.location}</p>
                  <a
                    href={venue.mapLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {venue.buttonLabel} <span>↗</span>
                  </a>
                </div>
                <div className="ivory-venue-icon">{venue.icon}</div>
              </article>
            ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="ivory-footer">
        <div className="ivory-footer-ornament">❧</div>
        <p>WITH LOVE AND JOY</p>
        <h2>{details.groom} <span>&</span> {details.bride}</h2>
        <p>{details.website.footerText}</p>
        <div className="ivory-footer-date">
          {formatDate(details.weddingDate)}
        </div>
      </footer>

    </main>
  );
}

export default IvoryElegance;
