import { useEffect } from "react";

const SITE_URL = "https://mstream.site";
const DEFAULT_IMAGE = `${SITE_URL}/img/landingpage.webp`;
const DEFAULT_KEYWORDS =
  "free streaming movie websites, free movies, free TV series, movie stream, TV series stream, watch movies online free, free TV shows streaming, anime streaming, HD movies online, MStream";

const upsertMeta = (selector, attrName, attrValue, content) => {
  if (!content) return;
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
};

const upsertCanonical = (href) => {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }
  link.setAttribute("href", href);
};

export const useSEO = ({
  title,
  description,
  keywords = DEFAULT_KEYWORDS,
  canonicalPath = "/",
  image = DEFAULT_IMAGE,
  type = "website",
  structuredData = null,
}) => {
  useEffect(() => {
    const normalizedPath = canonicalPath.startsWith("/")
      ? canonicalPath
      : `/${canonicalPath}`;
    const canonicalUrl = `${SITE_URL}${normalizedPath}`;

    if (title) {
      document.title = title;
      upsertMeta('meta[property="og:title"]', "property", "og:title", title);
      upsertMeta(
        'meta[property="twitter:title"]',
        "property",
        "twitter:title",
        title,
      );
    }

    if (description) {
      upsertMeta('meta[name="description"]', "name", "description", description);
      upsertMeta(
        'meta[property="og:description"]',
        "property",
        "og:description",
        description,
      );
      upsertMeta(
        'meta[property="twitter:description"]',
        "property",
        "twitter:description",
        description,
      );
    }

    if (keywords) {
      upsertMeta('meta[name="keywords"]', "name", "keywords", keywords);
    }

    upsertCanonical(canonicalUrl);
    upsertMeta('meta[property="og:url"]', "property", "og:url", canonicalUrl);
    upsertMeta(
      'meta[property="twitter:url"]',
      "property",
      "twitter:url",
      canonicalUrl,
    );
    upsertMeta('meta[property="og:type"]', "property", "og:type", type);

    if (image) {
      upsertMeta('meta[property="og:image"]', "property", "og:image", image);
      upsertMeta(
        'meta[property="twitter:image"]',
        "property",
        "twitter:image",
        image,
      );
    }

    const scriptId = "mstream-dynamic-jsonld";
    const existingScript = document.getElementById(scriptId);

    if (structuredData) {
      const script = existingScript || document.createElement("script");
      script.id = scriptId;
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(structuredData);
      if (!existingScript) {
        document.head.appendChild(script);
      }
    } else if (existingScript) {
      existingScript.remove();
    }

    return () => {
      const dynamicScript = document.getElementById(scriptId);
      if (dynamicScript) {
        dynamicScript.remove();
      }
    };
  }, [title, description, keywords, canonicalPath, image, type, structuredData]);
};
