import React, { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import Action from '../Redux/Action';
import './Home.css';

const Home = () => {
  const { products, error, loading } = useSelector((state) => state.products);
  const dispatch = useDispatch();
  const [currentImage, setCurrentImage] = useState(0);

  const images = [
    {
      src: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8YnVzJTIwdHJhdmVsfGVufDB8fDB8fHww',
      alt: 'Bus Station',
      text: 'Start your adventure from here.'
    },
    {
      src: 'https://media.istockphoto.com/id/1154164634/photo/white-bus-traveling-on-the-asphalt-road-around-line-of-trees-in-rural-landscape-at-sunset.jpg?s=612x612&w=0&k=20&c=e7W4o2ajRuKWIFkrO7Imkg_azl79fOi3sJ7eacDEUNQ=',
      alt: 'Red Bus',
      text: 'Reliable, Safe, and Always on Time.'
    },
    {
      src: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2f/fa/de/62/caption.jpg?w=500&h=400&s=1',
      alt: 'Yellow Bus',
      text: 'Travel in style. Our luxury coaches redefine road travel.'
    }
  ];

  useEffect(() => {
    dispatch(Action());
  }, [dispatch]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prevImage) => (prevImage + 1) % images.length);
    }, 3000); // Change image every 3 seconds

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="home-container">
      <div className="carousel-container">
        {images.map((image, index) => (
          <div
            key={index}
            className={`carousel-slide ${index === currentImage ? 'active' : ''}`}
          >
            <img src={image.src} alt={image.alt} />
            <div className="carousel-text">{image.text}</div>
          </div>
        ))}
      </div>
      {loading ? (
        <div>Loading...</div>
      ) : error ? (
        <div>Error: {error}</div>
      ) : (
        <div className="card-container">
          {products && products.length > 0 ? (
            products.map((item, ind) => (
              <div className="productCart" key={ind}>
                <div className="productCart-inner">
                  <div className="productCart-front">
                    <img src={item.img} alt={item.name} className="product-image" />
                    <div className="productCart-content">
                      <h3>{item.name}</h3>
                      <p className="price">Rs.{item.price}</p>
                      <div className="rating">
                        <span>★★★★☆</span> 4.5
                      </div>
                    </div>
                  </div>
                  <div className="productCart-back">
                    <div className="details">
                      <p><strong>Location:</strong> {item.location}</p>
                      <p><strong>Time:</strong> {item.time}</p>
                    </div>
                    <Link to={`/booking/${item.id}`} className="btn">
                      Book Now
                    </Link>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div>No products found.</div>
          )}
        </div>
      )}
    </div>
  );
};

export default Home;