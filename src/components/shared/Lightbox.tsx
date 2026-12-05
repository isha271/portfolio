import React, { useEffect } from 'react';
import type { LightboxAsset } from '../../types/portfolio';

interface LightboxProps {
  asset: LightboxAsset | null;
  onClose: () => void;
}

export const Lightbox: React.FC<LightboxProps> = ({ asset, onClose }) => {
  useEffect(() => {
    if (!asset) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [asset, onClose]);

  return (
    <div
      id="lb"
      className={asset ? 'on' : ''}
      role="dialog"
      aria-modal="true"
      aria-label={asset?.alt || 'Image preview'}
      onClick={onClose}
    >
      {asset && <img src={asset.src} alt={asset.alt} onClick={(e) => e.stopPropagation()} />}
    </div>
  );
};
