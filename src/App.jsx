import { Container, Card, Badge } from "react-bootstrap";
import Name from "./components/Name.jsx";
import Price from "./components/Price.jsx";
import Description from "./components/Description.jsx";
import Image from "./components/Image.jsx";
import welcomeImg from "./assets/welcome.svg";

export default function App() {
  const firstName = "Ahmed"; // set to "" to show "Hello, there!"

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #f6f8ff, #fef6ff)",
        padding: "40px 0",
      }}
    >
      <Container style={{ maxWidth: 520 }}>
        <Card
          className="shadow-lg border-0"
          style={{ borderRadius: 18, overflow: "hidden" }}
        >
          <div style={{ padding: 14, background: "rgba(255,255,255,0.7)" }}>
            <Image />
          </div>

          <Card.Body style={{ padding: 22 }}>
            <div className="d-flex align-items-center justify-content-between">
              <Name />
              <Badge bg="dark" pill>
                New
              </Badge>
            </div>

            <Price />
            <Description />

            <div
              style={{
                padding: 12,
                borderRadius: 12,
                background: "rgba(0,0,0,0.04)",
              }}
            >
              <strong>
                {firstName ? `Hello, ${firstName}!` : "Hello, there!"}
              </strong>

              {firstName && (
                <img
                  src={welcomeImg}
                  alt="Welcome"
                  style={{
                    width: "100%",
                    height: 160,
                    objectFit: "contain",
                    borderRadius: 12,
                    marginTop: 12,
                  }}
                />
              )}
            </div>
          </Card.Body>
        </Card>
      </Container>
    </div>
  );
}
