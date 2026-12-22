import { ArrowUpRight, ExternalLink, FlaskConical, Info } from 'lucide-react';
import { isValidExternalUrl } from '../data/profile';
import { researchItems } from '../data/research';

export default function Research() {
  return (
    <section className="section wrap research-section" id="research">
      <div className="section-kicker">05 / RESEARCH &amp; EXPLORATION</div>
      <div className="section-heading">
        <h2>
          Applied research <em>work.</em>
        </h2>
        <p>
          Academic project exploration clearly distinguished from formally published or
          peer-reviewed research.
        </p>
      </div>

      <div className="research-list">
        {researchItems.map((item) => {
          const isPublished = item.classification === 'Published research';
          const dataset = item.datasetNote?.trim() ?? '';
          const metrics = item.metricsNote?.trim() ?? '';
          const hasMetadata = Boolean(dataset || metrics);
          const hasRepo = isValidExternalUrl(item.repoUrl);
          const hasPaper = isValidExternalUrl(item.paperUrl);

          return (
            <article className="research-card" key={item.id}>
              <div className="research-top">
                <div className="research-title-group">
                  <div className="research-icon" aria-hidden="true">
                    <FlaskConical size={19} />
                  </div>
                  <div>
                    <div className="project-type">{item.context}</div>
                    <h3>{item.title}</h3>
                  </div>
                </div>
                <span className={isPublished ? 'status featured' : 'status research-badge'}>
                  {isPublished ? 'Published research' : 'Academic project · Not formally published'}
                </span>
              </div>

              <div className="research-disclaimer" role="note">
                <Info size={15} aria-hidden="true" />
                <span>{item.statusNote}</span>
              </div>

              <p className="research-summary">{item.summary}</p>

              <div className={hasMetadata ? 'research-columns' : 'research-single-col'}>
                <div>
                  <h4>Technical focus &amp; workflow</h4>
                  <ul>
                    {item.methodology.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>

                {hasMetadata && (
                  <div className="research-meta-box">
                    <h4>Project details</h4>
                    <dl>
                      {dataset && (
                        <div>
                          <dt>Dataset</dt>
                          <dd>{dataset}</dd>
                        </div>
                      )}
                      {metrics && (
                        <div>
                          <dt>Evaluation metrics</dt>
                          <dd>{metrics}</dd>
                        </div>
                      )}
                    </dl>
                  </div>
                )}
              </div>

              <div className="stack">
                {item.stack.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              {(hasRepo || hasPaper) && (
                <div className="research-bottom">
                  {hasRepo && (
                    <a href={item.repoUrl!.trim()} target="_blank" rel="noopener noreferrer">
                      View repository <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  )}
                  {hasPaper && (
                    <a href={item.paperUrl!.trim()} target="_blank" rel="noopener noreferrer">
                      Read report / paper <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  )}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
