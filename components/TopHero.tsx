export default function TopHero() {
  return (
    <section className="top-hero">
      <div className="hero-avatar" aria-hidden="true" />
      <div>
        <div className="hero-title">Web Application Developer</div>
        <div className="hero-meta">
          <span>■ Backd Business Funding</span>
          <span>📍 Austin, Texas Metropolitan Area</span>
          <span>📡 On-site</span>
          <span>Full time</span>
          <span>Mid Level</span>
          <span>$65/yr - $70/yr</span>
        </div>
      </div>
      <div className="hero-actions">
        <button className="icon-btn" type="button" aria-label="Copy">
          ↗
        </button>
        <button className="icon-btn" type="button" aria-label="Save">
          ♡
        </button>
      </div>
    </section>
  );
}
