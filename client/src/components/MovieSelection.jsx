import React from "react";
import Card from "react-bootstrap/Card";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

const MovieSelection = ({ movieData }) => {
  return (
    <div className="container mt-4">
      <Row className="g-4">
        {" "}
        {/* g-4 adds spacing between cards */}
        {movieData.map((movieData, key) => {
          return (
            <Col key={key} md={4} sm={6} xs={12}>
              <Card style={{ width: "100%" }}>
                <Card.Img variant="top" src="#" />
                <Card.Body>
                  <Card.Title>{movieData.mov_title}</Card.Title>
                  <Card.Subtitle className="mb-2 text-muted">
                    {movieData.mov_price}
                  </Card.Subtitle>
                  <Card.Text>
                    Rental Price: {movieData.mov_rentalPrice}
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          );
        })}
      </Row>
    </div>
  );
};

export default MovieSelection;
