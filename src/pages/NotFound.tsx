import React from 'react';
import { Home, ArrowRight } from 'lucide-react';
import { Container } from '../components/common/Container';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { useSEO } from '../hooks/useSEO';

export const NotFound: React.FC = () => {
  useSEO({
    title: '404 Page Not Found | Vision Cloud',
    description: 'The requested Vision Cloud page could not be found. Browse our software engineering services, projects, or contact our team.',
    noindex: true
  });

  return (
    <div className="page-notfound" style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', paddingTop: 'var(--header-height)' }}>
      <Container size="narrow">
        <div style={{ textAlign: 'center', padding: '4rem 1rem' }}>
          <Badge variant="terracotta" style={{ marginBottom: '1.25rem' }}>404 · PAGE NOT FOUND</Badge>
          <h1 className="heading-xl" style={{ marginBottom: '1rem', color: 'var(--color-mocha)' }}>
            The requested page does not exist.
          </h1>
          <p style={{ fontSize: '1.1rem', color: 'var(--color-graphite)', marginBottom: '2.5rem', lineHeight: '1.6' }}>
            The page you are trying to visit may have moved, been removed, or the URL may be incorrect. Explore our main pages below.
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <Button to="/" variant="primary" icon={<Home size={15} />} iconPosition="left">
              Return to Homepage
            </Button>
            <Button to="/services" variant="outline" icon={<ArrowRight size={15} />}>
              Explore Services
            </Button>
            <Button to="/contact" variant="outline">
              Contact Vision Cloud
            </Button>
          </div>
        </div>
      </Container>
    </div>
  );
};
