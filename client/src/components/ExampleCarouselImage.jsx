import React from "react";
import Image from "react-bootstrap/Image";
import Col from "react-bootstrap/Col";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";

const ExampleCarouselImage = ({ src, alt, text }) => {
  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "450px",
        overflow: "hidden",
      }}
    >
      <Image
        src={src}
        alt={alt || text}
        fluid
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />
      {/*<Container>
        <Row>
          <Col xs={6} md={4}>
            <Image src="holder.js/171x180" thumbnail />
          </Col>
          <Col xs={6} md={4}>
            <Image src="holder.js/171x180" thumbnail />
          </Col>
          <Col xs={6} md={4}>
            <Image src="holder.js/171x180" thumbnail />
          </Col>
        </Row>
      </Container>*/}
    </div>
  );
};

export default ExampleCarouselImage;
