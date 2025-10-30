import React, { useState, useEffect } from 'react';
import axios from "axios";
import Carousel from 'react-bootstrap/Carousel';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import ExampleCarouselImage from '../components/ExampleCarouselImage';
import LoginModal from '../components/LoginModal';

// Example video data
const videoData = [
  { id: 1, title: 'The Future of AI', thumbnail: 'https://via.placeholder.com/300x180?text=AI+Video', category: 'Trending' },
  { id: 2, title: 'Space Exploration 101', thumbnail: 'https://via.placeholder.com/300x180?text=Space+Video', category: 'Trending' },
  { id: 3, title: 'Cooking with Science', thumbnail: 'https://via.placeholder.com/300x180?text=Cooking+Show', category: 'Recommended' },
  { id: 4, title: 'History of Film', thumbnail: 'https://via.placeholder.com/300x180?text=Film+Doc', category: 'Recommended' },
];

const Home = () => {
  const [loginModalShow, setLoginModalShow] = useState(false);
  const categories = [...new Set(videoData.map(v => v.category))];

  const handleLoginModalOpen = () => setLoginModalShow(true);
  const handleLoginModalClose = () => setLoginModalShow(false);

  useEffect(() => {
    axios.get("http://localhost:3005/api/")
      .then(response => console.log(response))
      .catch(error => console.error("API error:", error));
  }, []);

  return (
    <div className="home-background mb-5 style={{ minHeight: '1200px' }}">
      <h2 className="my-4 text-center">Welcome to VidHub</h2>

      {/* Featured Carousel */}
      <Carousel className="mb-5">
        <Carousel.Item>
          <ExampleCarouselImage src="https://via.placeholder.com/1200x450?text=Featured+Movie+1" text="Featured Movie 1" />
          <Carousel.Caption>
            <h3>Featured Movie #1</h3>
            <p>Stream or rent the latest blockbuster now.</p>
          </Carousel.Caption>
        </Carousel.Item>

        <Carousel.Item>
          <ExampleCarouselImage src="https://via.placeholder.com/1200x450?text=Featured+Movie+2" text="Featured Movie 2" />
          <Carousel.Caption>
            <h3>Featured Movie #2</h3>
            <p>Explore amazing stories from around the world.</p>
          </Carousel.Caption>
        </Carousel.Item>

        <Carousel.Item>
          <ExampleCarouselImage src="https://via.placeholder.com/1200x450?text=Featured+Movie+3" text="Featured Movie 3" />
          <Carousel.Caption>
            <h3>Featured Movie #3</h3>
            <p>Discover exclusive new releases here.</p>
          </Carousel.Caption>
        </Carousel.Item>
      </Carousel>

      {/* Video Rows by Category */}
      {categories.map(category => (
        <Container key={category} className="mb-4">
          <h4 className="mb-3">{category}</h4>
          <Row>
            {videoData
              .filter(video => video.category === category)
              .map(video => (
                <Col key={video.id} sm={6} md={4} lg={3} className="mb-3">
                  <Card className="shadow-sm">
                    <Card.Img variant="top" src={video.thumbnail} alt={video.title} />
                    <Card.Body>
                      <Card.Title>{video.title}</Card.Title>
                      <div className="d-flex justify-content-between">
                        <Button variant="primary" size="sm">▶ Play Sample</Button>
                        <Button variant="outline-secondary" size="sm">Rent</Button>
                        <Button variant="outline-success" size="sm">Buy</Button>
                      </div>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
          </Row>
        </Container>
      ))}

      {/* Login Button */}
      <div className="text-center mt-4">
        <Button variant="success" onClick={handleLoginModalOpen}>
          Login
        </Button>
      </div>

      {/* Login Modal */}
      <LoginModal show={loginModalShow} onHide={handleLoginModalClose} />
    </div>
  );
};

export default Home;
