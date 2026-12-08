import { useEffect, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import { galleryItems, styleById } from '../../data/content.js';
import StyleArt from '../common/StyleArt.jsx';

const categories = ['All', ...new Set(galleryItems.map((g) => g.category))];

function Tile({ item, onOpen }) {
  const style = styleById[item.style];
  return (
    <motion.button
      layout
      layoutId={`tile-${item.id}`}
      className={`gallery__tile gallery__tile--${item.size}`}
      onClick={() => onOpen(item)}
      data-cursor="View"
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.85 }}
      transition={{ type: 'spring', stiffness: 250, damping: 28 }}
    >
      {item.image ? <img src={item.image} alt={item.title} loading="lazy" /> : <StyleArt style={style} label={false} />}
      <div className="gallery__caption">
        <span>{item.category}</span>
        <strong>{item.title}</strong>
      </div>
    </motion.button>
  );
}

export default function GalleryGrid() {
  const [cat, setCat] = useState('All');
  const [selected, setSelected] = useState(null);
  const items = cat === 'All' ? galleryItems : galleryItems.filter((g) => g.category === cat);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setSelected(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <section className="section container">
      <LayoutGroup>
        <div className="filters" role="tablist" aria-label="Filter gallery">
          {categories.map((c) => (
            <button key={c} role="tab" aria-selected={cat === c} className={`filters__btn ${cat === c ? 'active' : ''}`} onClick={() => setCat(c)}>
              {cat === c && <motion.span layoutId="gallery-pill" className="filters__pill" />}
              <span className="filters__label">{c}</span>
            </button>
          ))}
        </div>

        <motion.div layout className="gallery">
          <AnimatePresence mode="popLayout">
            {items.map((item) => (
              <Tile key={item.id} item={item} onOpen={setSelected} />
            ))}
          </AnimatePresence>
        </motion.div>

        <AnimatePresence>
          {selected && (
            <motion.div
              className="lightbox"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
              role="dialog"
              aria-modal="true"
              aria-label={selected.title}
            >
              <motion.div layoutId={`tile-${selected.id}`} className="lightbox__content" onClick={(e) => e.stopPropagation()}>
                {selected.image ? (
                  <img src={selected.image} alt={selected.title} />
                ) : (
                  <StyleArt style={styleById[selected.style]} />
                )}
                <div className="lightbox__info">
                  <span className="eyebrow">{selected.category} · {styleById[selected.style].name}</span>
                  <h3>{selected.title}</h3>
                </div>
                <button className="lightbox__close" onClick={() => setSelected(null)} aria-label="Close">×</button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </LayoutGroup>
    </section>
  );
}
