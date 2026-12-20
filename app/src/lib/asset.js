// Astro exposes imported images/media as ImageMetadata objects ({ src, width, ... })
// in some builds. Normalise them to a plain URL string for React components.
// Spaces (e.g. in the Windows project path during dev) are percent-encoded so
// they never break srcset parsing.
export function assetUrl(asset) {
  if (!asset) return ''
  const src = typeof asset === 'string' ? asset : asset.src
  return src.replace(/ /g, '%20')
}
