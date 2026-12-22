import type { ComponentType } from 'react';
import { BookOpen, Cpu, Sparkles, Trophy } from 'lucide-react';
import { achievements } from '../data/achievements';
import type { AchievementIconKey } from '../data/achievements';

const achievementIcons: Record<AchievementIconKey, ComponentType<{ 'aria-hidden'?: boolean }>> = {
  sparkles: Sparkles,
  trophy: Trophy,
  cpu: Cpu,
  book: BookOpen,
};

export default function Achievements() {
  return (
    <section className="section achievements-section" id="achievements">
      <div className="wrap">
        <div className="section-kicker">08 / ACHIEVEMENTS &amp; INITIATIVE</div>
        <div className="section-heading">
          <h2>
            Learning beyond <em>the classroom.</em>
          </h2>
          <p>
            Hands-on workshops, self-directed technical learning, recognition, and community
            teaching.
          </p>
        </div>

        <div className="achievements-grid">
          {achievements.map((item) => {
            const Icon = achievementIcons[item.icon];
            return (
              <article className="achievement-card" key={item.id}>
                <div className="achievement-top">
                  <div className="initiative-icon">
                    <Icon aria-hidden={true} />
                  </div>
                  <span className={item.highlight ? 'status featured' : 'status'}>
                    {item.highlight ?? item.category}
                  </span>
                </div>
                <div className="project-type">{item.category}</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
