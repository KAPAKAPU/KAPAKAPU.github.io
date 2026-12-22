import { experiences } from '../data/experience';

export default function Experience() {
  return (
    <section className="section experience-section" id="experience">
      <div className="wrap">
        <div className="section-kicker">02 / EXPERIENCE</div>
        <div className="section-heading">
          <h2>
            Where I've <em>worked.</em>
          </h2>
          <p>Experience across product development, engineering and teaching.</p>
        </div>

        <div className="timeline">
          {experiences.map((item) => (
            <article className="timeline-item" key={item.id}>
              <div className="timeline-date">{item.date}</div>
              <div className="timeline-main">
                <div className="timeline-title">
                  <h3>{item.title}</h3>
                  <span className={item.tagMuted ? 'tag muted' : 'tag'}>{item.tag}</span>
                </div>
                {item.company && <div className="company">{item.company}</div>}
                <p>{item.description}</p>
                {item.highlights && item.highlights.length > 0 && (
                  <ul>
                    {item.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
