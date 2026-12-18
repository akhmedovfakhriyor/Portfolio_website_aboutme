import { Artwork } from '../types';
import { PERSONAL_INFO } from '../data/portfolioData';
import { CardViewer } from './CardViewer';

interface ArtworkLightboxProps {
  artwork: Artwork | null;
  artworks: Artwork[];
  onClose: () => void;
  onSelect: (art: Artwork) => void;
}

export function ArtworkLightbox({artwork, artworks, onClose, onSelect}: ArtworkLightboxProps) {
  if (!artwork) return null;
  const index = artworks.indexOf(artwork);
  return <CardViewer work={artwork} media={artwork.gallery?.length ? artwork.gallery : [artwork.imageUrl]}
    onClose={onClose}
    onAdjacent={artworks.length > 1
      ? step => onSelect(artworks[(index + step + artworks.length) % artworks.length])
      : undefined}>
    <p>{artwork.description}</p>
    <h3>Medium & tools</h3>
    <p>{artwork.tools.join(' · ')}</p>
    <h3>Artist</h3>
    <p>{PERSONAL_INFO.name}</p>
  </CardViewer>;
}
