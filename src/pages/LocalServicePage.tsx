import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, MessageSquare, Phone, Mail } from 'lucide-react';
import { Container } from '../components/common/Container';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { Reveal } from '../components/animation/Reveal';
import { StructuredData } from '../components/seo/StructuredData';
import { useSEO } from '../hooks/useSEO';
import { buildServiceSchema, buildFAQSchema } from '../config/site';
import {
  getGeneralWhatsAppUrl,
  getGeneralEmailUrl,
  PHONE_DISPLAY,
  PHONE_TEL,
  CONTACT_EMAIL
} from '../config/contact';
import { localServicesData, type LocalServicePageData } from '../data/localServices';

interface LocalServicePageProps {
  slug: string;
}

export const LocalServicePage: React.FC<LocalServicePageProps> = ({ slug }) => {
  const data = localServicesData.find((item) => item.slug === slug) as LocalServicePageData;

  useSEO({
    title: data.metaTitle,
    description: data.metaDescription,
    canonicalPath: data.path
  });

  const areaLabel = data.areaServedLabel || 'Thoothukudi';
  const relatedPages = data.relatedSlugs
    .map((relSlug) => localServicesData.find((item) => item.slug === relSlug))
    .filter((item): item is LocalServicePageData => Boolean(item));

  return (
    <div className="page-local-service">
      <StructuredData
        id={`service-${data.slug}`}
        data={buildServiceSchema({
          name: `${data.serviceType} in ${areaLabel}`,
          description: data.metaDescription,
          path: data.path,
          serviceType: data.serviceType,
          areaServed: areaLabel
        })}
      />
      <StructuredData id={`faq-${data.slug}`} data={buildFAQSchema(data.faqs)} />

      {/* Hero Header */}
      <section
        className="section-pad--compact bg-ivory"
        style={{ paddingTop: 'calc(var(--header-height) + 2rem)' }}
      >
        <Container>
          <Breadcrumbs
            items={[
              { label: 'Services', path: '/services' },
              { label: `${data.serviceType} in ${areaLabel}` }
            ]}
          />
          <Reveal>
            <div style={{ maxWidth: '860px' }}>
              <Badge variant="terracotta" style={{ marginBottom: '1rem' }}>
                {data.badge}
              </Badge>
              <h1 className="heading-display" style={{ marginBottom: '1.25rem' }}>
                {data.h1Prefix}{' '}
                <span className="heading-accent heading-accent--terracotta">
                  {data.h1Highlight}
                </span>
                {data.h1Suffix ? ` ${data.h1Suffix}` : ''}
              </h1>
              <p className="text-lead" style={{ marginBottom: '2rem' }}>
                {data.intro}
              </p>
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                <Button
                  to={`/contact?service=${encodeURIComponent(data.contactServiceParam)}`}
                  variant="primary"
                  size="lg"
                  icon={<ArrowRight size={16} />}
                >
                  Start a Project
                </Button>
                <a
                  href={getGeneralWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--outline btn--lg"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}
                >
                  <MessageSquare size={16} />
                  <span>WhatsApp ({PHONE_DISPLAY})</span>
                </a>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Overview & Target Organizations */}
      <section className="section-pad bg-cream">
        <Container>
          <div className="split-editorial" style={{ gap: '3rem', alignItems: 'start' }}>
            <Reveal>
              <div>
                <h2 className="heading-xl" style={{ marginBottom: '1.25rem', color: 'var(--color-mocha)' }}>
                  {data.overviewTitle}
                </h2>
                {data.overviewParagraphs.map((paragraph, idx) => (
                  <p
                    key={idx}
                    style={{
                      fontSize: '1.025rem',
                      lineHeight: '1.75',
                      marginBottom: '1.15rem',
                      color: 'var(--color-graphite-dark)'
                    }}
                  >
                    {paragraph}
                  </p>
                ))}
                <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap', marginTop: '1.5rem' }}>
                  {data.technologies.map((tech) => (
                    <span
                      key={tech}
                      style={{
                        fontSize: '0.78rem',
                        fontFamily: 'var(--font-mono)',
                        padding: '0.3rem 0.65rem',
                        borderRadius: 'var(--radius-xs)',
                        backgroundColor: 'var(--bg-surface)',
                        border: '1px solid var(--border-default)',
                        color: 'var(--color-mocha)'
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delayMs={120}>
              <div
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderRadius: 'var(--radius-lg)',
                  border: '1px solid var(--border-default)',
                  padding: '2rem',
                  boxShadow: 'var(--shadow-sm)'
                }}
              >
                <h3
                  className="heading-sm"
                  style={{ marginBottom: '1.25rem', color: 'var(--color-mocha)' }}
                >
                  {data.whoItHelpsTitle}
                </h3>
                <ul
                  style={{
                    listStyle: 'none',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.85rem',
                    marginBottom: '1.75rem'
                  }}
                >
                  {data.whoItHelps.map((item, idx) => (
                    <li
                      key={idx}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '0.6rem',
                        fontSize: '0.95rem',
                        lineHeight: '1.55'
                      }}
                    >
                      <CheckCircle2
                        size={17}
                        className="text-terracotta"
                        style={{ marginTop: '0.2rem', flexShrink: 0 }}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div
                  style={{
                    paddingTop: '1.25rem',
                    borderTop: '1px solid var(--border-subtle)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.5rem',
                    fontSize: '0.9rem'
                  }}
                >
                  <a
                    href={`tel:${PHONE_TEL}`}
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', color: 'var(--color-mocha)' }}
                  >
                    <Phone size={14} className="text-terracotta" />
                    <span>{PHONE_DISPLAY}</span>
                  </a>
                  <a
                    href={getGeneralEmailUrl()}
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', color: 'var(--color-mocha)' }}
                  >
                    <Mail size={14} className="text-terracotta" />
                    <span>{CONTACT_EMAIL}</span>
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Capabilities Grid */}
      <section className="section-pad bg-ivory">
        <Container>
          <Reveal>
            <h2 className="heading-xl" style={{ marginBottom: '2rem', color: 'var(--color-mocha)' }}>
              {data.offeringsTitle}
            </h2>
          </Reveal>
          <div className="grid-2" style={{ gap: '1.5rem' }}>
            {data.offerings.map((offering, idx) => (
              <Reveal key={offering.title} delayMs={idx * 60}>
                <div className="editorial-card" style={{ height: '100%' }}>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.78rem',
                      color: 'var(--color-terracotta)',
                      fontWeight: 600,
                      marginBottom: '0.5rem',
                      display: 'block'
                    }}
                  >
                    0{idx + 1}
                  </span>
                  <h3 className="heading-sm" style={{ marginBottom: '0.65rem', color: 'var(--color-mocha)' }}>
                    {offering.title}
                  </h3>
                  <p style={{ fontSize: '0.96rem', lineHeight: '1.65', margin: 0 }}>
                    {offering.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Local FAQ Section */}
      <section className="section-pad bg-cream">
        <Container size="narrow">
          <Reveal>
            <Badge variant="default" style={{ marginBottom: '0.75rem' }}>
              COMMON QUESTIONS
            </Badge>
            <h2 className="heading-xl" style={{ marginBottom: '2rem', color: 'var(--color-mocha)' }}>
              Frequently Asked Questions
            </h2>
          </Reveal>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {data.faqs.map((faq) => (
              <Reveal key={faq.question}>
                <div
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    border: '1px solid var(--border-default)',
                    borderRadius: 'var(--radius-md)',
                    padding: '1.5rem'
                  }}
                >
                  <h3 className="heading-sm" style={{ marginBottom: '0.5rem', color: 'var(--color-mocha)' }}>
                    {faq.question}
                  </h3>
                  <p style={{ margin: 0, fontSize: '0.96rem', lineHeight: '1.65', color: 'var(--color-graphite-dark)' }}>
                    {faq.answer}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
          <div style={{ marginTop: '1.75rem' }}>
            <Link
              to="/faq"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                fontSize: '0.92rem',
                fontWeight: 600,
                color: 'var(--color-terracotta-dark)'
              }}
            >
              <span>View all Vision Cloud FAQs</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </Container>
      </section>

      {/* Related Services Internal Linking */}
      <section className="section-pad--compact bg-ivory">
        <Container>
          <Reveal>
            {data.nearbyAreas && data.nearbyAreas.length > 0 && (
              <div style={{ marginBottom: '2rem', paddingBottom: '1.5rem', borderBottom: '1px solid var(--border-subtle)' }}>
                <span style={{ fontSize: '0.78rem', fontFamily: 'var(--font-mono)', color: 'var(--color-terracotta-dark)', letterSpacing: '0.06em', display: 'block', marginBottom: '0.6rem' }}>
                  NEARBY AREAS SERVED REMOTELY
                </span>
                <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
                  {data.nearbyAreas.map((area) => (
                    <span
                      key={area}
                      style={{
                        fontSize: '0.8rem',
                        fontFamily: 'var(--font-mono)',
                        padding: '0.28rem 0.65rem',
                        borderRadius: 'var(--radius-xs)',
                        backgroundColor: 'var(--bg-surface)',
                        border: '1px solid var(--border-default)',
                        color: 'var(--color-mocha)'
                      }}
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            )}
            <h2 className="heading-md" style={{ marginBottom: '1.25rem', color: 'var(--color-mocha)' }}>
              Explore Related Services
            </h2>
            <div className="grid-3" style={{ gap: '1.25rem' }}>
              {relatedPages.map((rel) => (
                <Link
                  key={rel.slug}
                  to={rel.path}
                  className="editorial-card"
                  style={{ textDecoration: 'none', color: 'inherit', height: '100%' }}
                >
                  <h3 className="heading-sm" style={{ marginBottom: '0.4rem', color: 'var(--color-mocha)' }}>
                    {rel.serviceType}
                  </h3>
                  <p style={{ fontSize: '0.9rem', lineHeight: '1.55', color: 'var(--color-graphite)', marginBottom: '1rem' }}>
                    {rel.metaDescription}
                  </p>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      fontSize: '0.85rem',
                      fontWeight: 600,
                      color: 'var(--color-terracotta-dark)',
                      marginTop: 'auto'
                    }}
                  >
                    <span>Learn more</span>
                    <ArrowRight size={13} />
                  </span>
                </Link>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Bottom CTA */}
      <section className="section-pad--compact bg-cinema">
        <Container>
          <Reveal>
            <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto' }}>
              <Badge variant="inverse" style={{ marginBottom: '1rem' }}>
                INDEPENDENT DIGITAL ENGINEERING
              </Badge>
              <h2 className="heading-xl" style={{ color: 'var(--color-warm-ivory)', marginBottom: '1.25rem' }}>
                Ready to discuss your{' '}
                <span className="heading-accent heading-accent--champagne">
                  {data.serviceType.toLowerCase()}
                </span>{' '}
                project?
              </h2>
              <p style={{ color: 'var(--text-inverse-muted)', fontSize: '1.05rem', marginBottom: '2rem' }}>
                Share your goals and timeline with Vision Cloud. We respond directly with practical technical next steps.
              </p>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                <Button
                  to={`/contact?service=${encodeURIComponent(data.contactServiceParam)}`}
                  variant="terracotta"
                  size="lg"
                  icon={<ArrowRight size={16} />}
                >
                  Request a Project Consultation
                </Button>
                <Button to="/projects" variant="outline-inverse" size="lg">
                  Explore Our Projects
                </Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </div>
  );
};
