import React from "react";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import "bootstrap/dist/css/bootstrap.min.css"; // importing boostrap css for styling
import { Image as BootstrapImage, Col, Container, Row } from "react-bootstrap"; // for ading a container and row for responsive layout
import Image from "./components/Image";
import Name from "./components/Name";
import Description from "./components/Description";
import Price from "./components/Price";

const firstName = "Yakine";

function App() {
  return (
    <Container
      fluid
      className="d-flex justify-content-center align-items-center min-vh-100"
    >
      <Row className="justify-content-center w-100">
        <Col xs={12} md={8} lg={6} xl={5}>
          {/* Greeting */}
          <div className="text-center mb-4">
            <h2 className="fw-bold">
              Hello, {firstName ? firstName : "there"} 🎀
            </h2>
          </div>

          {/* Product Card */}
          <Card className="shadow-lg border-0 rounded-4 p-4 text-center">
            {/* Product Image */}
            <Card.Img
              src={Image()} // Using Image() component to get the image URL
              alt="Product"
              className="rounded-4 mb-4 img-fluid"
              style={{ maxHeight: "400px", objectFit: "contain" }}
            />

            <Card.Body>
              {/* Product name */}
              <Card.Title className="fs-3 fw-bold mb-3">
                <Name />
              </Card.Title>

              {/* Product description */}
              <Card.Text className="fs-5 mb-3">
                <Description />
              </Card.Text>

              {/* Product price */}
              <Card.Text className="fs-4 fw-bold mb-4">
                <Price />
              </Card.Text>

              {/* Add to cart button */}
              <div className="d-grid">
                <Button
                  style={{ backgroundColor: "#ff69b4", border: "none" }}
                  size="lg"
                  className="fw-bold py-2"
                >
                  Add to Cart
                </Button>
              </div>
            </Card.Body>
          </Card>

          {/* Message under card */}
          <div className="text-center mt-4">
            <h4>
              Hello, {firstName ? firstName : "there"}!
            </h4>
            {firstName && (
              <img
                src={Image()} 
                alt="Product"
                className="img-fluid mt-3 rounded-4"
                style={{ maxHeight: "200px" }}
              />
            )}
          </div>
        </Col>
      </Row>
    </Container>
  );
}

export default App;
