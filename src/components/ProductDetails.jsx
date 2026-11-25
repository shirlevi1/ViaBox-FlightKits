import React, { useLayoutEffect, useRef } from 'react';
import { X } from 'phosphor-react';
import formatPrice from '../formatPrice';

export default function ProductDetails({ box, demoMode, onClose, onAdd }) {
  const dialogRef = useRef(null);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="kit-dialog"
      dir="rtl"
      lang="he"
      aria-labelledby="kit-title"
      onCancel={event => { event.preventDefault(); onClose(); }}
      onClick={event => {
        if (event.target !== event.currentTarget) return;
        const { left, right, top, bottom } = event.currentTarget.getBoundingClientRect();
        if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) {
          onClose();
        }
      }}
    >
      <button type="button" className="kit-close" onClick={onClose} aria-label="סגירת פרטי הקופסה">
        <X size={20} aria-hidden="true" />
      </button>
      <div className="kit-layout">
        <div className="kit-media">
          <img src={box.img} alt={box.title} />
        </div>
        <div className="kit-info">
          {box.category && <p className="product-category">{box.category}</p>}
          <h2 id="kit-title">{box.title}</h2>
          {box.desc && <p className="kit-summary">{box.desc}</p>}
          {box.details && box.details !== box.desc && <p className="kit-description">{box.details}</p>}
          <div className="kit-purchase">
            <p className="kit-price">
              <strong>{formatPrice(box.price)}</strong>
              {demoMode && <span>מחיר לדוגמה</span>}
            </p>
            <button type="button" className="product-add" onClick={() => onAdd(box)}>הוספה לעגלה</button>
          </div>
        </div>
      </div>
    </dialog>
  );
}
