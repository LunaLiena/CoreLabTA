import React from "react";
import Image from "next/image";

export interface CarouselProps {
  carouselImages: Array<string>;
  duration?: number; // Длительность полного цикла в секундах
}

export const Carousel: React.FC<CarouselProps> = ({
  carouselImages,
  duration = 20
}) => {
  // Дублируем массив для бесконечного эффекта
  const extendedImages = [...carouselImages, ...carouselImages];

  return (
    <div style={{
      overflow: 'hidden',
      width: '100%',
      position: 'relative',
    }}>
      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(calc(-220px * ${carouselImages.length}));
          }
        }
      `}</style>

      <div
        style={{
          display: 'flex',
          gap: '20px',
          animation: `scroll ${duration}s linear infinite`,
          width: 'max-content',
        }}
      >
        {extendedImages.map((imageUrl, index) => (
          <div
            key={`${index}-${imageUrl}`}
            style={{
              flex: '0 0 auto',
              width: '200px',
              height: '200px',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              borderRadius: '12px',
              boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)',
              padding: '10px',
              overflow: 'hidden',
            }}
          >
            <div style={{
              position: 'relative',
              width: '100%',
              height: '100%',
            }}>
              <Image
                src={imageUrl}
                alt={`Carousel Image ${index % carouselImages.length + 1}`}
                fill
                sizes="200px"
                style={{
                  objectFit: 'contain',
                  objectPosition: 'center',
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};