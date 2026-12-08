import PageTransition from '../components/common/PageTransition.jsx';
import PageHeader from '../components/common/PageHeader.jsx';
import CTABanner from '../components/common/CTABanner.jsx';
import GalleryGrid from '../components/gallery/GalleryGrid.jsx';

export default function Gallery() {
  return (
    <PageTransition>
      <PageHeader
        eyebrow="Gallery"
        title="Moments from the floor."
        text="Showcases, workshops, weddings, reels and everyday magic at the studio."
        bgWord="GALLERY"
      />
      <GalleryGrid />
      <CTABanner title="Be in the next frame." />
    </PageTransition>
  );
}
