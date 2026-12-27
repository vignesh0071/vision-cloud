import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import { Container } from '../common/Container';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import { Reveal } from '../animation/Reveal';

const SERVICE_CLUSTERS = [
  {
    region: 'Primary Service Hub',
    note: 'Core digital engineering coverage for local businesses, startups, and commercial teams.',
    areas: ['Thoothukudi (Tuticorin)', 'Pudukottai (Thoothukudi District)', 'Ottapidaram'],
    links: [
      { label: 'Website Development', to: '/website-development-thoothukudi' },
      { label: 'Software Development', to: '/software-development-thoothukudi' },
      { label: 'Mobile Apps', to: '/app-development-thoothukudi' },
      { label: 'E-commerce', to: '/ecommerce-development-thoothukudi' },
      { label: 'Digital Solutions', to: '/digital-solutions-thoothukudi' }
    ]
  },
  {
    region: 'Coastal & Southern Thoothukudi District',
    note: 'Websites, booking flows, and digital storefronts for hospitality, trade, and local services.',
    areas: ['Tiruchendur', 'Kayalpattinam', 'Arumuganeri', 'Authoor'],
    links: [{ label: 'Explore Tiruchendur & Coastal Services', to: '/website-development-tiruchendur' }]
  },
  {
    region: 'Northern & Western Thoothukudi District',
    note: 'Business websites, B2B catalogs, and e-commerce systems for trade, food, and distribution.',
    areas: ['Kovilpatti', 'Ettayapuram', 'Vilathikulam'],
    links: [{ label: 'Explore Kovilpatti Services', to: '/website-development-kovilpatti' }]
  },
  {
    region: 'Central & Inland Towns',
    note: 'Clean, mobile-first websites for institutions, retail shops, clinics, and service providers.',
    areas: ['Sathankulam', 'Nazareth', 'Srivaikuntam'],
    links: [{ label: 'Explore Sathankulam & Inland Services', to: '/website-development-sathankulam' }]
  },
  {
    region: 'Adjacent Southern Tamil Nadu Markets',
    note: 'Custom software, web applications, and mobile apps delivered remotely with direct engineering access.',
    areas: ['Tirunelveli', 'Palayamkottai', 'Tenkasi'],
    links: [{ label: 'Explore Tirunelveli Software Services', to: '/software-development-tirunelveli' }]
  }
];

export const ServiceAreasSection: React.FC = () => {
  return (
    <section
      id="service-areas"
      className="section-pad--compact bg-cream"
      aria-labelledby="service-areas-heading"
    >
      <Container>
        <Reveal>
          <div style={{ maxWidth: '780px', marginBottom: '2rem' }}>
            <Badge variant="default" style={{ marginBottom: '0.75rem' }}>
              SERVICE COVERAGE · SOUTHERN TAMIL NADU
            </Badge>
            <h2
              id="service-areas-heading"
              className="heading-lg"
              style={{ marginBottom: '0.6rem', color: 'var(--color-mocha)' }}
            >
              Areas We Serve Across Thoothukudi &amp; Nearby Regions
            </h2>
            <p style={{ fontSize: '0.98rem', color: 'var(--color-graphite)', margin: 0, lineHeight: '1.65' }}>
              Vision Cloud operates as an independent digital engineering studio serving Thoothukudi (Tuticorin),
              surrounding district towns, and nearby regional markets remotely and through direct project consultations.
              We do not operate separate physical branch offices in these towns—every project is handled directly by our engineering team.
            </p>
          </div>

          <div className="grid-3" style={{ gap: '1.25rem', marginBottom: '2rem' }}>
            {SERVICE_CLUSTERS.map((cluster) => (
              <div
                key={cluster.region}
                className="editorial-card"
                style={{ height: '100%', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', color: 'var(--color-terracotta-dark)' }}>
                  <MapPin size={15} aria-hidden="true" />
                  <h3 className="heading-sm" style={{ margin: 0, color: 'var(--color-mocha)', fontSize: '1.05rem' }}>
                    {cluster.region}
                  </h3>
                </div>
                <p style={{ fontSize: '0.88rem', lineHeight: '1.55', color: 'var(--color-graphite)', margin: 0 }}>
                  {cluster.note}
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                  {cluster.areas.map((area) => (
                    <span
                      key={area}
                      style={{
                        fontSize: '0.75rem',
                        fontFamily: 'var(--font-mono)',
                        padding: '0.2rem 0.55rem',
                        borderRadius: 'var(--radius-xs)',
                        backgroundColor: 'var(--color-subtle-beige)',
                        color: 'var(--color-mocha)'
                      }}
                    >
                      {area}
                    </span>
                  ))}
                </div>
                <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '0.4rem', paddingTop: '0.5rem' }}>
                  {cluster.links.map((link) => (
                    <Link
                      key={link.to}
                      to={link.to}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                        fontSize: '0.84rem',
                        fontWeight: 600,
                        color: 'var(--color-terracotta-dark)'
                      }}
                    >
                      <span>{link.label}</span>
                      <ArrowRight size={12} />
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div
            style={{
              backgroundColor: 'var(--bg-surface)',
              border: '1px solid var(--border-default)',
              borderRadius: 'var(--radius-md)',
              padding: '1.5rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1.25rem',
              flexWrap: 'wrap'
            }}
          >
            <p style={{ margin: 0, fontSize: '0.96rem', color: 'var(--color-mocha)', maxWidth: '640px' }}>
              Looking for professional website development in Thoothukudi or nearby areas? Contact Vision Cloud to discuss your project.
            </p>
            <Button to="/contact" variant="primary" size="sm" icon={<ArrowRight size={14} />}>
              Discuss Your Project
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
};
