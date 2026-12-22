import { Award, BadgeCheck, BookOpen, Briefcase, ExternalLink } from 'lucide-react';
import { certificationCategoryLabels } from '../data/certifications';
import type { Certification } from '../data/certifications';
import { isValidExternalUrl } from '../data/profile';

interface CertificationCardProps {
  certification: Certification;
}

export default function CertificationCard({ certification }: CertificationCardProps) {
  const hasVerificationLink = isValidExternalUrl(certification.verificationUrl);
  const isVerified = certification.verified && hasVerificationLink;
  const hasImage = Boolean(certification.imageUrl?.trim());
  const title = certification.title.trim();
  const date = certification.date?.trim() ?? '';
  const credentialId = certification.credentialId?.trim() ?? '';
  const summary = certification.summary?.trim() ?? '';

  const categoryLabel = certification.category
    ? certificationCategoryLabels[certification.category]
    : 'Type not specified';

  const renderIcon = () => {
    switch (certification.category) {
      case 'job-simulation':
        return <Briefcase size={17} />;
      case 'course-completion':
        return <BookOpen size={17} />;
      case 'professional-certification':
      default:
        return <Award size={17} />;
    }
  };

  return (
    <article className={isVerified ? 'cert-card verified' : 'cert-card unverified'}>
      <div className="cert-top">
        <span className="cert-issuer">{certification.issuer}</span>
        <div className="cert-badges">
          <span className="status">{categoryLabel}</span>
          {isVerified && (
            <span className="status featured verified-badge">
              <BadgeCheck size={12} aria-hidden="true" /> Verified
            </span>
          )}
        </div>
      </div>

      {hasImage && (
        <div className="cert-media">
          <img
            src={certification.imageUrl!.trim()}
            alt={
              title
                ? `${title} certificate from ${certification.issuer}`
                : `${certification.issuer} credential`
            }
            loading="lazy"
          />
        </div>
      )}

      <div className="cert-heading">
        <div className="cert-icon" aria-hidden="true">
          {renderIcon()}
        </div>
        <div>
          <h3>{title || certification.issuer}</h3>
          {(date || credentialId) && (
            <span className="cert-meta">
              {date}
              {date && credentialId ? ' · ' : ''}
              {credentialId ? `ID: ${credentialId}` : ''}
            </span>
          )}
        </div>
      </div>

      {summary && <p>{summary}</p>}

      {!isVerified && !summary && (
        <p className="cert-pending-note">Credential details will be published once verified.</p>
      )}

      {hasVerificationLink && (
        <div className="cert-bottom">
          <a
            href={certification.verificationUrl!.trim()}
            target="_blank"
            rel="noopener noreferrer"
          >
            Verify credential <ExternalLink size={14} aria-hidden="true" />
          </a>
        </div>
      )}
    </article>
  );
}
