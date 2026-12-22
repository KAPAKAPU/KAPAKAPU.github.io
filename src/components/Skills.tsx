import { skills } from '../data/skills';

export default function Skills() {
  return (
    <section className="section skills-section" id="skills">
      <div className="wrap">
        <div className="section-kicker">04 / TOOLKIT</div>
        <div className="section-heading">
          <h2>
            Tools I use to <em>build.</em>
          </h2>
          <p>A growing toolkit across software engineering, AI and data.</p>
        </div>

        <div className="skills-grid">
          {skills.map((category, index) => (
            <div className="skill-card" key={category.group}>
              <div className="skill-number">{String(index + 1).padStart(2, '0')}</div>
              <h3>{category.group}</h3>
              <div className="skill-pills">
                {category.items.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
