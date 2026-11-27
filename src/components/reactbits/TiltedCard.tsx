import React, { useRef, useState } from 'react';

interface TiltedCardProps {
  imageSrc: string;
  altText?: string;
  captionText?: string;
  subtitle?: string;
  badge?: string;
  containerHeight?: string;
  containerWidth?: string;
  imageHeight?: string;
  imageWidth?: string;
  scaleOnHover?: number;
  rotateAmplitude?: number;
  showMobileWarning?: boolean;
  showTooltip?: boolean;
  className?: string;
  onClick?: () => void;
}

const TiltedCard: React.FC<TiltedCardProps> = ({
  imageSrc,
  altText = 'Tilted Card',
  captionText,
  subtitle,
  badge,
  scaleOnHover = 1.04,
  rotateAmplitude = 12,
  className = '',
  onClick
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [scale, setScale] = useState(1);
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = e.clientX - rect.left - rect.width / 2;
    const offsetY = e.clientY - rect.top - rect.height / 2;

    const rotX = (offsetY / (rect.height / 2)) * -rotateAmplitude;
    const rotY = (offsetX / (rect.width / 2)) * rotateAmplitude;

    setRotateX(rotX);
    setRotateY(rotY);

    const glareX = ((e.clientX - rect.left) / rect.width) * 100;
    const glareY = ((e.clientY - rect.top) / rect.height) * 100;
    setGlare({ x: glareX, y: glareY, opacity: 0.25 });
  };

  const handleMouseEnter = () => {
    setScale(scaleOnHover);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    setScale(1);
    setGlare({ x: 50, y: 50, opacity: 0 });
  };

  return (
    <div
      ref={ref}
      className={`relative cursor-pointer select-none perspective-[1000px] ${className}`}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{
        transformStyle: 'preserve-3d',
      }}
    >
      <div
        className="w-full h-full rounded-2xl overflow-hidden border border-white/10 bg-arena-900 transition-transform duration-200 ease-out shadow-2xl relative"
        style={{
          transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(${scale})`,
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Parallax Image */}
        <div className="relative w-full h-full aspect-[3/4] overflow-hidden">
          <img
            src={imageSrc}
            alt={altText}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-arena-950 via-arena-950/40 to-transparent opacity-90" />
        </div>

        {/* Dynamic Specular Glare */}
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-300"
          style={{
            background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255,255,255,${glare.opacity}), transparent 70%)`
          }}
        />

        {/* Card Content with 3D Depth */}
        <div
          className="absolute inset-0 p-5 flex flex-col justify-between z-10 pointer-events-none"
          style={{ transform: 'translateZ(30px)' }}
        >
          <div className="flex justify-between items-start">
            {badge && (
              <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-rose-500/90 text-white backdrop-blur-md uppercase tracking-wider shadow-lg">
                {badge}
              </span>
            )}
          </div>

          <div>
            {captionText && (
              <h4 className="text-xl font-extrabold text-white tracking-tight drop-shadow-md">
                {captionText}
              </h4>
            )}
            {subtitle && (
              <p className="text-xs font-medium text-slate-300 mt-1">
                {subtitle}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TiltedCard;
