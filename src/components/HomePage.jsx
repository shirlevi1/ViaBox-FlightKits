import React, { useState } from 'react';
import './HomePage.css';
import destinationCollage from '../images/cover.png';
import formatPrice from '../formatPrice';
import ProductDetails from './ProductDetails';
import { useOutletContext, useSearchParams } from 'react-router-dom';

// Destinations in right-to-left reading order within the original collage.
const destinations = [
  ['צרפת', 2, 0], ['מקסיקו', 1, 0], ['ברזיל', 0, 0],
  ['תאילנד', 2, 1], ['יוון', 1, 1], ['הודו', 0, 1],
  ['ניו יורק', 2, 2], ['איטליה', 1, 2], ['יפן', 0, 2],
];

export default function HomePage() {
  const { boxes, demoMode, error, setCartItems, setCartOpen } = useOutletContext();
  const [selectedBox, setSelectedBox] = useState(null);
  const [category, setCategory] = useState('');
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedId = searchParams.get('kit');
  const openBox = demoMode ? boxes.find(box => box.id === selectedId) : selectedBox;
  const categories = [...new Set(boxes.map(box => box.category))];
  const visibleBoxes = demoMode && category
    ? boxes.filter(box => box.category === category)
    : boxes;

  const showDetails = (box) => {
    if (!demoMode) {
      setSelectedBox(box);
      return;
    }
    const params = new URLSearchParams(searchParams);
    if (box) params.set('kit', box.id);
    else params.delete('kit');
    setSearchParams(params, { replace: !box });
  };

  const handleAddToCart = (box) => {
    setCartItems(items => items.some(item => item.id === box.id)
      ? items.map(item => item.id === box.id ? { ...item, quantity: item.quantity + 1 } : item)
      : [...items, { ...box, quantity: 1 }]);
    setCartOpen(true);
  };

  return (
    <div className="homepage" dir="rtl" lang="he">
      <section className="destinations" aria-labelledby="destinations-title">
        <h1 id="destinations-title">היעדים שלנו</h1>
        <ul className="destination-grid">
          {destinations.map(([name, column, row]) => (
            <li key={name}>
              <figure className="destination-photo" style={{ '--photo-column': column, '--photo-row': row }}>
                <img src={destinationCollage} alt="" width="1920" height="1080" />
                <figcaption>{name}</figcaption>
              </figure>
            </li>
          ))}
        </ul>

        <div className="destination-intro">
          <h2>טסים מסביב לעולם בלי לצאת מהבית</h2>
          <p>
            כל קופסה מביאה אליכם את הטעמים, הריחות, המוזיקה, הסרטונים והפריטים המיוחדים ליעד שבחרתם.
            היא מתאימה למתנה, לפינוק אישי או לחוויה עם כל המשפחה.
          </p>
        </div>
      </section>

      {/* Product list section */}
      <section className="products">
        <h2>הקופסאות שלנו</h2>
        {demoMode === null && !error && <p className="catalog-status" role="status">הקופסאות נטענות…</p>}
        {error && <p className="catalog-status" role="status">לא הצלחנו לטעון את הקופסאות כרגע.</p>}
        {demoMode && (
          <>
            <p className="demo-disclosure">הדגמת תיק עבודות · מוצרים ומחירים לדוגמה בלבד</p>
            <div className="demo-filter">
              <label htmlFor="destination-region">אזור</label>
              <select id="destination-region" value={category} onChange={event => setCategory(event.target.value)}>
                <option value="">כל היעדים</option>
                {categories.map(region => <option key={region}>{region}</option>)}
              </select>
            </div>
          </>
        )}
        <div className="product-grid">
          {/* Loop over each product box and render it */}
          {visibleBoxes.map((box) => (
            <article key={box.id} className="product-card">
              <img src={box.img} alt={box.title} className="box-image" loading="lazy" />
              <div className="product-body">
                {box.category && <p className="product-category">{box.category}</p>}
                <h3>{box.title}</h3>
                <p className="product-description">{box.desc}</p>
                <strong className="product-price">{formatPrice(box.price)}</strong>
                <div className="product-actions">
                  <button type="button" className="product-add" onClick={() => handleAddToCart(box)}
                    aria-label={`הוספת ${box.title} לעגלה`}>הוספה לעגלה</button>
                  <button type="button" className="product-details" onClick={() => showDetails(box)}
                    aria-haspopup="dialog" aria-label={`פרטים על ${box.title}`}>פרטים</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {openBox && (
        <ProductDetails
          box={openBox}
          demoMode={demoMode}
          onClose={() => showDetails(null)}
          onAdd={box => {
            showDetails(null);
            handleAddToCart(box);
          }}
        />
      )}
    </div>
  );
}
