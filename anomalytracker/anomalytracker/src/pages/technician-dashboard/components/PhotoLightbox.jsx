import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import { API_BASE } from 'api';

const PhotoLightbox = ({ 
  isOpen, 
  photoUrl, 
  onClose,
  className = '' 
}) => {
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setScale(1);
      setPosition({ x: 0, y: 0 });
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e?.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleZoomIn = () => {
    setScale(prev => Math.min(prev * 1.5, 5));
  };

  const handleZoomOut = () => {
    setScale(prev => Math.max(prev / 1.5, 0.5));
  };

  const handleResetZoom = () => {
    setScale(1);
    setPosition({ x: 0, y: 0 });
  };

  const handleMouseDown = (e) => {
    if (scale > 1) {
      setIsDragging(true);
      setDragStart({
        x: e?.clientX - position?.x,
        y: e?.clientY - position?.y
      });
    }
  };

  const handleMouseMove = (e) => {
    if (isDragging && scale > 1) {
      setPosition({
        x: e?.clientX - dragStart?.x,
        y: e?.clientY - dragStart?.y
      });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleWheel = (e) => {
    e?.preventDefault();
    if (e?.deltaY < 0) {
      handleZoomIn();
    } else {
      handleZoomOut();
    }
  };

  if (!isOpen || !photoUrl) return null;

  return (
    <div className={`fixed inset-0 z-[1030] bg-black/90 flex items-center justify-center ${className}`}>
      {/* Controls */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-[1031]">
        <div className="flex items-center space-x-2">
          <Button
            variant="secondary"
            size="sm"
            iconName="ZoomIn"
            onClick={handleZoomIn}
            disabled={scale >= 5}
          >
            Zoom +
          </Button>
          <Button
            variant="secondary"
            size="sm"
            iconName="ZoomOut"
            onClick={handleZoomOut}
            disabled={scale <= 0.5}
          >
            Zoom -
          </Button>
          <Button
            variant="secondary"
            size="sm"
            iconName="RotateCcw"
            onClick={handleResetZoom}
          >
            Réinitialiser
          </Button>
          <span className="text-white text-sm font-medium bg-black/50 px-2 py-1 rounded">
            {Math.round(scale * 100)}%
          </span>
        </div>
        <Button
          variant="secondary"
          size="sm"
          iconName="X"
          onClick={onClose}
        >
          Fermer
        </Button>
      </div>
      {/* Image Container */}
      <div 
        className="relative w-full h-full flex items-center justify-center cursor-move"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onWheel={handleWheel}
        style={{ cursor: scale > 1 ? (isDragging ? 'grabbing' : 'grab') : 'default' }}
      >
        <div
          className="transition-transform duration-200 ease-out"
          style={{
            transform: `translate(${position?.x}px, ${position?.y}px) scale(${scale})`,
            transformOrigin: 'center center'
          }}
        >
          <Image
            src={`${API_BASE}${photoUrl}`}
            alt="Anomalie en grand format"
            className="max-w-[90vw] max-h-[90vh] object-contain select-none"
            draggable={false}
          />
        </div>
      </div>
      {/* Instructions */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-[1031]">
        <div className="bg-black/70 text-white text-sm px-4 py-2 rounded-lg">
          <div className="flex items-center space-x-4">
            <span className="flex items-center space-x-1">
              <Icon name="MousePointer" size={14} />
              <span>Cliquer et glisser pour déplacer</span>
            </span>
            <span className="flex items-center space-x-1">
              <Icon name="Mouse" size={14} />
              <span>Molette pour zoomer</span>
            </span>
            <span className="flex items-center space-x-1">
              <Icon name="Keyboard" size={14} />
              <span>Échap pour fermer</span>
            </span>
          </div>
        </div>
      </div>
      {/* Backdrop Click Handler */}
      <div 
        className="absolute inset-0 z-[1029]"
        onClick={onClose}
      />
    </div>
  );
};

export default PhotoLightbox;