import Snowfall from '../Snowfall/Snowfall';
import './Modal.css';

export default function Modal({ isOpen, onClose, children }) {
  if (!isOpen) return null;

  return (
    <div className="santa-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <Snowfall layerClass="snowfall-over-blur" />

      <div className="santa-modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="garland-edge" aria-hidden="true">
          {Array.from({ length: 14 }).map((_, i) => (
            <span key={i} className={`garland-lamp lamp-${i % 4}`} />
          ))}
        </div>

        <button
          type="button"
          className="modal-close-circle"
          onClick={onClose}
          aria-label="Закрыть окно"
        >
          ✕
        </button>

        <div className="santa-modal-scroll">
          <div className="santa-modal-content">{children}</div>
        </div>
      </div>
    </div>
  );
}