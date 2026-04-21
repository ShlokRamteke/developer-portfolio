import { useEffect } from 'react';
import { ENV } from '../utils/env';

const metadata = {
  title: "Shlok Ramteke | Software Engineer  | React & Next.js Developer",
  description:
    "Software Engineer  in India building fast, reliable web apps with React, Next.js, Node.js and TypeScript. I work on AI-powered products, RAG systems, and full‑stack platforms that ship to production.",
  applicationName: "Shlok Ramteke Portfolio",
  keywords: [
    // Branded
    "Shlok Ramteke",
    "Shlok Ramteke portfolio",
    "shlok-ramteke",
    // Role / seniority
    "Software Engineer II",
    "senior frontend engineer",
    "full stack engineer",
    // Location + role
    "software engineer Bengaluru",
    "React developer Bengaluru",
    "Next.js developer Bengaluru",
    // Tech stack
    "React developer",
    "Next.js developer",
    "Node.js developer",
    "TypeScript developer",
    "MERN stack developer",
    "full stack JavaScript developer",
    // Domain / work type
    "AI powered applications",
    "RAG systems developer",
    "LLM applications developer",
    "SaaS product engineer",
    "web application developer",
  ],
  author: "Shlok Ramteke",
  creator: "Shlok Ramteke",
  publisher: "Shlok Ramteke",
};

export function MetaTags() {
  useEffect(() => {
    const websiteUrl = ENV.WEBSITE_URL || '';
    const gaId = ENV.GA_MEASUREMENT_ID;
     const clarityId = ENV.CLARITY_ID;
    
    // Update document title
    document.title = metadata.title;

    // Helper function to set or create meta tag
    const setMetaTag = (name: string, content: string, attribute: string = 'name') => {
      let meta = document.querySelector(`meta[${attribute}="${name}"]`);
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute(attribute, name);
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', content);
    };

    // Basic meta tags
    setMetaTag('description', metadata.description);
    setMetaTag('application-name', metadata.applicationName);
    setMetaTag('keywords', metadata.keywords.join(', '));
    setMetaTag('author', metadata.author);
    setMetaTag('creator', metadata.creator);
    setMetaTag('publisher', metadata.publisher);
    setMetaTag('referrer', 'origin-when-cross-origin');

    // Format detection
    setMetaTag('format-detection', 'email=no, address=no, telephone=no');

    // Google Site Verification
    if (ENV.GOOGLE_SITE_VERIFICATION) {
      setMetaTag('google-site-verification', ENV.GOOGLE_SITE_VERIFICATION);
    }

    let removeGaListeners: (() => void) | undefined;

    // Google Analytics (gtag)
    if (gaId) {
      const w = window as any;
      const normalizedGaId = gaId.trim();
      const isDevHost =
        window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
      w.dataLayer = w.dataLayer || [];
      w.gtag =
        w.gtag ||
        function (...args: any[]) {
          w.dataLayer.push(args);
        };

      const trackPageView = () => {
        w.gtag('event', 'page_view', {
          page_title: document.title,
          page_location: window.location.href,
          page_path: window.location.pathname + window.location.search,
        });
      };

      const initializeGa = () => {
        if (w.__portfolioGaInitializedId === normalizedGaId) return;
        w.gtag('js', new Date());
        w.gtag('config', normalizedGaId, {
          debug_mode: isDevHost,
          send_page_view: false,
        });
        w.__portfolioGaInitializedId = normalizedGaId;
        trackPageView();
      };

      const bindSpaNavigationTracking = () => {
        const originalPushState = history.pushState;
        const originalReplaceState = history.replaceState;

        const onNavigation = () => {
          trackPageView();
        };

        history.pushState = function (...args) {
          const result = originalPushState.apply(this, args as any);
          onNavigation();
          return result;
        };

        history.replaceState = function (...args) {
          const result = originalReplaceState.apply(this, args as any);
          onNavigation();
          return result;
        };

        window.addEventListener('popstate', onNavigation);
        window.addEventListener('hashchange', onNavigation);

        removeGaListeners = () => {
          history.pushState = originalPushState;
          history.replaceState = originalReplaceState;
          window.removeEventListener('popstate', onNavigation);
          window.removeEventListener('hashchange', onNavigation);
        };
      };

      const existingGaScript = document.querySelector(
        `script[src*="googletagmanager.com/gtag/js?id=${normalizedGaId}"]`
      ) as HTMLScriptElement | null;

      if (!existingGaScript) {
        const script = document.createElement('script');
        script.async = true;
        script.src = `https://www.googletagmanager.com/gtag/js?id=${normalizedGaId}`;
        script.onload = initializeGa;
        document.head.appendChild(script);
      } else {
        initializeGa();
      }

      bindSpaNavigationTracking();
    }

    // Microsoft Clarity — no-referrer often needed when Clarity is blocked by extensions or strict referrer policies
    if (clarityId && !(window as any).clarity) {
      const script = document.createElement('script');
      script.type = 'text/javascript';
      script.async = true;
      script.innerHTML = `
        (function(c,l,a,r,i,t,y){
          c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
          t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
          y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
        })(window, document, "clarity", "script", "${clarityId}");
      `;
      document.head.appendChild(script);
    }

    // Robots
    setMetaTag('robots', 'index, follow, nocache');
    setMetaTag('googlebot', 'index, follow, noimageindex, max-video-preview:-1, max-image-preview:large, max-snippet:-1');

    // Open Graph tags
    if (websiteUrl) {
      setMetaTag('og:type', 'website', 'property');
      setMetaTag('og:url', websiteUrl, 'property');
      setMetaTag('og:title', metadata.title, 'property');
      setMetaTag('og:description', metadata.description, 'property');
      setMetaTag('og:site_name', metadata.applicationName, 'property');
      setMetaTag('og:locale', 'en_US', 'property');
      setMetaTag('og:image', `${websiteUrl}/photo.jpeg`, 'property');
      setMetaTag('og:image:width', '1200', 'property');
      setMetaTag('og:image:height', '630', 'property');
      setMetaTag('og:image:alt', metadata.title, 'property');
    }

    // Twitter Card tags
    setMetaTag('twitter:card', 'summary_large_image', 'name');
    setMetaTag('twitter:title', metadata.title, 'name');
    setMetaTag('twitter:description', metadata.description, 'name');
    if (websiteUrl) {
      setMetaTag('twitter:url', websiteUrl, 'name');
      setMetaTag('twitter:image', `${websiteUrl}/photo.png`, 'name');
    }

    // Icons
    const setLinkTag = (rel: string, href: string, sizes?: string) => {
      let link = document.querySelector(`link[rel="${rel}"]`);
      if (!link) {
        link = document.createElement('link');
        link.setAttribute('rel', rel);
        document.head.appendChild(link);
      }
      link.setAttribute('href', href);
      if (sizes) {
        link.setAttribute('sizes', sizes);
      }
    };

    setLinkTag('icon', '/favicon.ico');
    setLinkTag('shortcut icon', '/favicon.ico');
    setLinkTag('apple-touch-icon', '/favicon.ico');

    return () => {
      if (removeGaListeners) {
        removeGaListeners();
      }
    };
  }, []);

  return null;
}
