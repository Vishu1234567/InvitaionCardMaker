import { useEffect, useState } from 'react';
import './FloralRomance.css';
import ScratchCard from '../../components/ScratchCard';

function FloralRomance({ weddingDetails }) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const target = new Date(
      `${weddingDetails.weddingDate}T${weddingDetails.weddingTime === '11:00 AM' ? '11:00:00' : '11:00:00'}`
    ).getTime();

    const update = () => {
      const diff = Math.max(0, target - Date.now());

      setTimeLeft({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff / 3600000) % 24),
        minutes: Math.floor((diff / 60000) % 60),
        seconds: Math.floor((diff / 1000) % 60)
      });
    };

    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, [weddingDetails.weddingDate, weddingDetails.weddingTime]);

  const formatDate = (date) => {
    const [year, month, day] = date.split('-');
    return new Date(Number(year), Number(month) - 1, Number(day))
      .toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      });
  };

  const getVenue = (id) =>
    weddingDetails.venues.find((venue) => venue.id === id);

  return (
    <main className="floral-page">

      <nav className="floral-nav">
        <span>❀</span>
        <p>{weddingDetails.groom} & {weddingDetails.bride}</p>
        <span>❀</span>
      </nav>

      {/* FLOWER GARDEN HERO */}

      {/* FLORAL ROMANCE CENTRED HERO */}
      <section className="floral-hero-new">
        <div className="floral-hero-decoration">✿ ❀ ✿</div>

        <p className="floral-hero-kicker">
          TOGETHER WITH THEIR FAMILIES
        </p>

        <h1 className="floral-hero-title">
          A Day Filled With Love
        </h1>

        <div className="floral-hero-photo-frame">
          <img
            src={weddingDetails.image}
            alt={`${weddingDetails.groom} and ${weddingDetails.bride}`}
          />
        </div>

        <div className="floral-hero-names">
          <span>{weddingDetails.groom}</span>
          <span className="floral-hero-ampersand">&</span>
          <span>{weddingDetails.bride}</span>
        </div>

        <p className="floral-hero-message">
          {weddingDetails.invitationMessage}
        </p>



        <div className="floral-hero-decoration">❀ ✿ ❀</div>
      </section>

      {/* SCRATCH TO REVEAL WEDDING DATE */}
      <ScratchCard
        weddingDate={weddingDetails.weddingDate}
        weddingTime={weddingDetails.weddingTime}
      />

      {/* LOVE STORY */}
      <section className="floral-story">
        <div className="floral-story-flower">✿</div>
        <p className="floral-kicker">A NOTE FROM OUR HEARTS</p>
        <h2>Love is in <em>full bloom</em></h2>
        <p>{weddingDetails.invitationMessage}</p>
        <span>With love, {weddingDetails.groom} & {weddingDetails.bride}</span>
      </section>

      {/* EVENTS */}

      {/* FLORAL TIMELINE EVENTS */}
      <section className="floral-events floral-events-timeline" id="floral-events">

        <div className="floral-heading">
          <p className="floral-kicker">OUR SPECIAL DAYS</p>
          <h2>Moments to Remember</h2>
          <span>Four beautiful celebrations, one unforgettable journey</span>
        </div>

        <div className="floral-timeline">
          {weddingDetails.events.map((event, index) => {
            const venue = getVenue(event.venueId);

            return (
              <article
                className="floral-timeline-item"
                key={event.id}
              >
                <div className="floral-timeline-marker">
                  {event.icon}
                </div>

                <div className="floral-timeline-card">
                  <span className="floral-timeline-number">
                    DAY 0{index + 1}
                  </span>

                  <div className="floral-timeline-flower">✿</div>

                  <p className="floral-timeline-label">
                    THE CELEBRATION
                  </p>

                  <h3>{event.name}</h3>

                  <p className="floral-timeline-date">
                    {formatDate(event.date)}
                  </p>

                  <p className="floral-timeline-time">
                    {event.time}
                  </p>

                  {venue && (
                    <p className="floral-timeline-location">
                      {venue.name}, {venue.location}
                    </p>
                  )}
                </div>
              </article>
            );
          })}
        </div>

      </section>


      {/* COUNTDOWN */}
      <section className="floral-countdown">
        <div className="floral-countdown-flower">✿</div>
        <p className="floral-kicker">COUNTING DOWN TO FOREVER</p>
        <h2>Our Special Day</h2>

        <div className="floral-countdown-grid">
          {[
            ['Days', timeLeft.days],
            ['Hours', timeLeft.hours],
            ['Minutes', timeLeft.minutes],
            ['Seconds', timeLeft.seconds]
          ].map(([label, value]) => (
            <div className="floral-countdown-item" key={label}>
              <span>{String(value).padStart(2, '0')}</span>
              <small>{label}</small>
            </div>
          ))}
        </div>
      </section>

      {/* VENUES */}
      <section className="floral-venues">
        <div className="floral-heading">
          <p className="floral-kicker">WHERE OUR STORY UNFOLDS</p>
          <h2>Join Our Celebrations</h2>
          <span>We would love to have you with us</span>
        </div>

        <div className="floral-venue-grid">
          {weddingDetails.venues
            .filter((venue) => venue.mapLink)
            .map((venue) => (
              <article className="floral-venue-card" key={venue.id}>
                <div className="floral-venue-flower">❀</div>
                <p>{venue.title}</p>
                <h3>{venue.name}</h3>
                <span>{venue.location}</span>
                <a href={venue.mapLink} target="_blank" rel="noopener noreferrer">
                  Find the Venue ↗
                </a>
              </article>
            ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="floral-footer">
        <div>❀ ✿ ❀</div>
        <p>WITH LOVE AND HAPPINESS</p>
        <h2>{weddingDetails.groom} <span>&</span> {weddingDetails.bride}</h2>
        <p>{formatDate(weddingDetails.weddingDate)}</p>
        <small>Made with love ♥</small>
      </footer>

    </main>
  );
}

export default FloralRomance;
