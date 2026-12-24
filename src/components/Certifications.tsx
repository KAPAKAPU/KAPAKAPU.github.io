import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { certifications, sortCertificationsByDate } from '../data/certifications';
import { isValidExternalUrl } from '../data/profile';
import CertificationCard from './CertificationCard';

const INITIAL_VISIBLE_COUNT = 6;
const sortedCertifications = sortCertificationsByDate(certifications);
const featuredCertifications = sortedCertifications.filter((cert) => cert.featured);
const initialCertifications = (
  featuredCertifications.length >= INITIAL_VISIBLE_COUNT
    ? featuredCertifications
    : [
        ...featuredCertifications,
        ...sortedCertifications.filter((cert) => !cert.featured),
      ]
).slice(0, INITIAL_VISIBLE_COUNT);

export default function Certifications() {
  const [showAll, setShowAll] = useState(false);

  const visibleCerts = showAll ? sortedCertifications : initialCertifications;
  const hasMoreCertifications = sortedCertifications.length > initialCertifications.length;

  const hasVerifiedEntries = sortedCertifications.some(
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
              : 'Distinguishing professional certifications, course-completion certificates, and industry job simulations. Verification links will be added once confirmed.'}
          </p>
        </div>

        <div className="cert-grid" id="certifications-list">
          {visibleCerts.map((cert) => (
            <CertificationCard key={cert.id} certification={cert} />
          ))}
        </div>

        {hasMoreCertifications && (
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
                  Show Less <ChevronUp size={16} aria-hidden="true" />
                </>
              ) : (
                <>
                  View All Certifications ({sortedCertifications.length}){' '}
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
