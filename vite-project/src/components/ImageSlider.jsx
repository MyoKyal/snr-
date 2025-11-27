import React, { useState, useEffect } from 'react';

const ImageSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  // Replace these with your actual images
  const slides = [
    {
      id: 1,
      image: 'https://tse1.mm.bing.net/th/id/OIP.w7NZlmbdBnTfgb6zmoG6LAHaGN?rs=1&pid=ImgDetMain&o=7&rm=3',
      alt: 'SNR Reactor Overview'
    },
    {
      id: 2,
      image: 'https://tse1.mm.bing.net/th/id/OIP.w7NZlmbdBnTfgb6zmoG6LAHaGN?rs=1&pid=ImgDetMain&o=7&rm=3',
      alt: 'Agriculture Field'
    },
    {
      id: 3,
      image: 'https://tse1.mm.bing.net/th/id/OIP.w7NZlmbdBnTfgb6zmoG6LAHaGN?rs=1&pid=ImgDetMain&o=7&rm=3',
      alt: 'Chin State Landscape'
    },
    {
      id: 4,
      image: 'https://tse1.mm.bing.net/th/id/OIP.w7NZlmbdBnTfgb6zmoG6LAHaGN?rs=1&pid=ImgDetMain&o=7&rm=3',
      alt: 'Advanced Technology'
    },
    {
      id: 5,
      image: 'https://tse1.mm.bing.net/th/id/OIP.w7NZlmbdBnTfgb6zmoG6LAHaGN?rs=1&pid=ImgDetMain&o=7&rm=3',
      alt: 'Local Community'
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <div className="slider-container">
      <div className="slider">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`slide ${index === currentSlide ? 'active' : ''}`}
          >
            <img 
              src={slide.image} 
              alt={slide.alt}
              onError={(e) => {
                e.target.src = `https://picsum.photos/800/400?random=${slide.id}`;
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ImageSlider;