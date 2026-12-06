export interface SeoMetadata {
  title: string;
  description: string;
  image: string;
}

export const DEFAULT_SEO_METADATA: SeoMetadata = {
  title: 'Naufal Zanuar Fadlillah | Portofolio',
  description:
    'Portofolio Naufal Zanuar Fadlillah, mahasiswa S1 Teknik Elektro Institut Teknologi Kalimantan (ITK) yang berfokus pada embedded systems, IoT, sistem tenaga listrik, dan robotika.',
  image: '/assets/profile/avatar.jpg',
};

function setMetaContent(
  attribute: 'name' | 'property',
  key: string,
  content: string,
): void {
  let element = document.head.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`,
  );

  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.append(element);
  }

  element.content = content;
}

export function applySeoMetadata(
  metadata: Partial<SeoMetadata> = {},
): void {
  if (typeof document === 'undefined') {
    return;
  }

  const resolved = { ...DEFAULT_SEO_METADATA, ...metadata };
  document.title = resolved.title;
  setMetaContent('name', 'description', resolved.description);
  setMetaContent('property', 'og:title', resolved.title);
  setMetaContent('property', 'og:description', resolved.description);
  setMetaContent('property', 'og:image', resolved.image);
  setMetaContent('name', 'twitter:title', resolved.title);
  setMetaContent('name', 'twitter:description', resolved.description);
  setMetaContent('name', 'twitter:image', resolved.image);
}
