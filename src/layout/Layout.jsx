import { useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import Footer from '../components/Footer';
import MarketTicker from '../components/MarketTicker';
import Navbar from '../components/Navbar';

export default function Layout({ title, description, keywords, children }) {
  const location = useLocation();

  // ================= ROUTE CHANGE =================

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  return (
    <>
      {/* ================= SEO ================= */}

      <Helmet>
        <title>{title}</title>

        <meta name="description" content={description} />

        <meta
          name="keywords"
          content={
            keywords ||
            'alphaedge, quantitative finance, algorithmic trading, AI'
          }
        />

        <meta property="og:title" content={title} />

        <meta property="og:description" content={description} />

        <meta property="og:type" content="website" />

        <meta property="og:url" content={`https://alphaedge.net.in${location.pathname}`} />

        <meta property="og:site_name" content="AlphaEdge" />

        <meta property="og:image" content="https://alphaedge.net.in/logocroppedbg.png" />

        <meta name="twitter:card" content="summary" />

        <meta name="twitter:title" content={title} />

        <meta name="twitter:description" content={description} />

        <meta name="twitter:image" content="https://alphaedge.net.in/logocroppedbg.png" />

        <meta name="robots" content="index, follow" />

        <meta name="author" content="AlphaEdge" />

        <meta name="theme-color" content="#020817" />

        <link rel="canonical" href={`https://alphaedge.net.in${location.pathname}`} />

        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'EducationalOrganization',
            name: 'AlphaEdge',
            description:
              'Premium research-led institute for quantitative finance, algorithmic trading and applied AI',
            url: 'https://alphaedge.net.in',
            sameAs: [
              'https://linkedin.com/company/alphaedge',
              'https://twitter.com/alphaedge',
            ],
            image: 'https://alphaedge.net.in/logocroppedbg.png',
            address: {
              '@type': 'PostalAddress',
              addressCountry: 'IN',
            },
          })}
        </script>

        {location.pathname === '/' && (
          <script type="application/ld+json">
            {JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'WebSite',
              name: 'AlphaEdge',
              alternateName: 'Alpha Edge',
              url: 'https://alphaedge.net.in/',
            })}
          </script>
        )}
      </Helmet>

      {/* ================= PAGE ================= */}

      <div className="min-h-screen bg-[var(--page-bg)] text-[var(--text-primary)] transition-colors duration-300">

        {/* ====================================================== */}
        {/* NAVIGATION */}
        {/* ====================================================== */}

        <Navbar />

        {/* ====================================================== */}
        {/* MAIN */}
        {/* ====================================================== */}
        <MarketTicker/>
        <main>{children}</main>

        {/* ====================================================== */}
        {/* FOOTER */}
        {/* ====================================================== */}

        <Footer />

      </div>

      <a
        href={`https://wa.me/919205775137?text=${encodeURIComponent("Hi AlphaEdge, I'm interested in your programmes. Could you please share more details?")}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with AlphaEdge on WhatsApp"
        title="Chat with AlphaEdge on WhatsApp"
        className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#25D366] sm:bottom-6 sm:right-6"
      >
        <svg viewBox="0 0 24 24" className="h-8 w-8" fill="currentColor" aria-hidden="true">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.372-.025-.521-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.875 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.262.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.999-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.002-5.45 4.437-9.884 9.893-9.884 2.644.001 5.13 1.031 6.997 2.9a9.825 9.825 0 0 1 2.896 6.994c-.002 5.45-4.439 9.885-9.883 9.885m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.334.157 11.89c0 2.096.547 4.142 1.588 5.946L0 24l6.335-1.663a11.87 11.87 0 0 0 5.708 1.455h.005c6.554 0 11.89-5.335 11.893-11.89a11.82 11.82 0 0 0-3.477-8.414z" />
        </svg>
      </a>
    </>
  );
}
