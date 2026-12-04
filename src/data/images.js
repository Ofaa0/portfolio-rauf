// Single registry of image assets: dimensions (to prevent layout shift), alt text and provenance key (see IMAGE_SOURCES.md).
import street from '../assets/images/street.webp'
import portrait from '../assets/images/portrait-cutout.webp'
import about from '../assets/images/about-portrait.webp'
import rider from '../assets/images/rider-sunset.webp'
import silhouettes from '../assets/images/silhouettes-sunset.webp'
import banner from '../assets/images/riders-banner.webp'
import arthurTown from '../assets/images/arthur-town.webp'
import noir from '../assets/images/noir-blur.webp'
import poncho from '../assets/images/poncho-dark.webp'
export const images = {
  street: { src: street, w: 1376, h: 768, alt: '' },
  portrait: { src: portrait, w: 640, h: 1147, alt: 'Stylised portrait of the developer in a Western waistcoat holding a revolver' },
  about: { src: about, w: 720, h: 1290, alt: 'Stylised portrait of the developer against a red Western sky' },
  rider: { src: rider, w: 735, h: 412, alt: 'Lone rider on horseback against a desert sunset' },
  silhouettes: { src: silhouettes, w: 736, h: 414, alt: '' },
  banner: { src: banner, w: 733, h: 194, alt: 'Riders crossing a red landscape' },
  arthurTown: { src: arthurTown, w: 736, h: 1104, alt: 'Gunslinger in a leather vest standing in front of a wooden building' },
  noir: { src: noir, w: 720, h: 720, alt: 'Blurred noir figure in a hat against a rust-red wall' },
  poncho: { src: poncho, w: 736, h: 839, alt: 'Masked rider in a patterned poncho in the dark' },
}
