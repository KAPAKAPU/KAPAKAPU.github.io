import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { certifications } from '../data/certifications';
import { isValidExternalUrl } from '../data/profile';
import CertificationCard from './CertificationCard';

export default function Certifications() {
  const [showAll, setShowAll] = useState(false);

  const featuredCerts = certifications.filter((cert) => cert.featured);
  const additionalCount = certifications.length - featuredCerts.length;
  const visibleCerts = showAll ? certifications : featuredCerts;

  const hasVerifiedEntries = certifications.some(
    (cert) => cert.verified && isValidExternalUrl(cert.verificationUrl),
  );

  return (
    <section className="section certifications-section" id="certifications">
      <div className="wrap">
        <div className="section-kicker">06 / CERTIFICATIONS</div>
        <div className="section-heading">
          <h2>
            Credentials &amp; <em>simulations.</em>
          </h2>
          <p>
            {hasVerifiedEntries
              ? 'Distinguishing professional certifications, course-completion certificates, and industry job simulations.'
              : 'Issuers represented across learning programmes and job simulations. Verified titles, dates, and credential links are not yet published.'}
          </p>
        </div>

        <div className="cert-grid" id="certifications-list">
          {visibleCerts.map((cert) => (
            <CertificationCard key={cert.id} certification={cert} />
          ))}
        </div>

        {additionalCount > 0 && (
          <div className="cert-toggle-wrap">
            <button
              type="button"
              className="button secondary cert-toggle"
              onClick={() => setShowAll((prev) => !prev)}
              aria-expanded={showAll}
              aria-controls="certifications-list"
            >
              {showAll ? (
                <>
                  Show Featured Credentials <ChevronUp size={16} aria-hidden="true" />
                </>
              ) : (
                <>
                  View All Certifications ({certifications.length}){' '}
                  <ChevronDown size={16} aria-hidden="true" />
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
