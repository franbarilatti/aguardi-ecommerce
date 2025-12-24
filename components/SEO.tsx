
import React, { useEffect } from 'react';

interface SEOProps {
  title: string;
  description: string;
  keywords?: string;
  image?: string;
  url?: string;
  schema?: object; // JSON-LD structured data
}

const SEO: React.FC<SEOProps> = ({ 
  title, 
  description, 
  keywords = "ropa infantil, gala, mar del plata, moda, aguardi", 
  image = "https://lh3.googleusercontent.com/aida-public/AB6AXuByqUjl4Hv_S6m4_4HhBaNthvhhX-W_koH7etcZ0UP-Bs0u61LGWwuNWvIhLZvh-HNXMZ1FsFukZFhE5Ge_fbje0JPQmBfaD71pFQXvxkzgSNAPtgAwppkCFbJZIMwP476VxwwNvMhRWRevJ8T4CsLsjaE3wV0wwK3FKAATKK1Qt60zcicLPq6hIC8kxx23uR7C78ToYz91NI89yuD0Zirn9792e2gY0PW4gdBXASwGq8tM5wioUz815CYhK_qTapnyHtV-ogI4ntRI",
  url = window.location.href,
  schema
}) => {

  useEffect(() => {
    // Update Title
    document.title = `${title} | Aguardi`;

    // Update Meta Tags function
    const updateMeta = (name: string, content: string) => {
      let element = document.querySelector(`meta[name="${name}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute('name', name);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    const updateOgMeta = (property: string, content: string) => {
      let element = document.querySelector(`meta[property="${property}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute('property', property);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    updateMeta('description', description);
    updateMeta('keywords', keywords);
    
    updateOgMeta('og:title', title);
    updateOgMeta('og:description', description);
    updateOgMeta('og:image', image);
    updateOgMeta('og:url', url);

    // Inject JSON-LD Schema
    if (schema) {
      let script = document.getElementById('json-ld-schema');
      if (!script) {
        script = document.createElement('script');
        script.id = 'json-ld-schema';
        script.setAttribute('type', 'application/ld+json');
        document.head.appendChild(script);
      }
      script.textContent = JSON.stringify(schema);
    }

    // Cleanup not strictly necessary for simple meta tags in SPA if overwritten, 
    // but good practice if we were doing more complex DOM manipulation.
  }, [title, description, keywords, image, url, schema]);

  return null;
};

export default SEO;
