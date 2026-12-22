import { quickFacts } from '../data/profile';

export default function About() {
  return (
    <section className="section wrap" id="about">
      <div className="section-kicker">01 / ABOUT</div>
      <div className="about-grid">
        <h2>
          Curious by nature.
          <br />
          <em>Builder by practice.</em>
        </h2>
        <div className="about-text">
          <p>
            I’m a Computer Engineering graduate from Ramrao Adik Institute of Technology, with a
            foundation in software development and data science. My professional work spans frontend
            engineering, backend APIs, dashboards and application development.
          </p>
          <p>
            Alongside my full-stack experience, I’m building deeper practical knowledge in
            Generative AI, retrieval-augmented generation and agentic applications. I value clear
            engineering, thoughtful user experiences and continuous learning.
          </p>
          <div className="quick-facts">
            {quickFacts.map((fact) => (
              <div key={fact.label}>
                <strong>{fact.value}</strong>
                <span>{fact.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
