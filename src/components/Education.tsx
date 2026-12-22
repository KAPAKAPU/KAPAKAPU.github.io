import { GraduationCap } from 'lucide-react';
import { educationEntries } from '../data/profile';

export default function Education() {
  return (
    <section className="section wrap education" id="education">
      <div className="section-kicker">07 / EDUCATION</div>
      <div className="education-single">
        <h2>
          Foundations that
          <br />
          <em>keep me curious.</em>
        </h2>
        <div className="education-list">
          {educationEntries.map((entry) => (
            <div className="education-card" key={entry.degree}>
              <GraduationCap aria-hidden="true" />
              <div>
                <h3>{entry.degree}</h3>
                <p>{entry.institution}</p>
                <span>
                  {entry.period} · {entry.score}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
