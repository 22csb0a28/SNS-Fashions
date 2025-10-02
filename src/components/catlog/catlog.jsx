import React, { useState, useEffect } from 'react';
import './catlog.css';
import catlog_image1 from '../../assets/calog-image-1.png';
import catlog_image2 from '../../assets/calog-image-1.png';

const Catlog = () => {
  const images = [catlog_image1, catlog_image2];
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 3000); // change every 3 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className='catlog'>
      <h2>Catalog</h2>
      <p>Explore our exclusive collection of fashion items.</p>

      <div className="carousel-container">
        <div
          className="carousel-slider"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {images.map((img, idx) => (
            <img key={idx} src={img} alt={`Catalog ${idx}`} />
          ))}
        </div>
      </div>

      <div className="button">
        <a href="src/assets/SNS_FASHIONS CATALOGUE.pdf" download>
          <button>View Catalog</button>
        </a>
      </div>
    </div>
  );
};

export default Catlog;
