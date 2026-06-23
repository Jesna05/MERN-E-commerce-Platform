import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import Container from "react-bootstrap/Container";

function Register() {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
    role: "",
    address: "",
  });

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  const register = async () => {
    try {
      const res = await axios.post(
        "http://localhost:3005/user/register",
        user
      );

      alert(res.data.msg);

      if (
        res.data.msg === "Registered Successfully"
      ) {
        navigate("/login");
      }
    } catch (err) {
      console.log(err);
      alert("Registration Failed");
    }
  };

  return (
    <Container
      className="d-flex justify-content-center align-items-center"
      style={{ minHeight: "100vh" }}
    >
      <Card
        className="shadow-lg p-4"
        style={{
          width: "500px",
          borderRadius: "15px",
        }}
      >
        <Card.Body>
          <Card.Title className="text-center mb-4">
            <h2>Register</h2>
          </Card.Title>

          <Form>
            <Form.Group className="mb-3">
              <Form.Control
                type="text"
                name="name"
                placeholder="Name"
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Control
                type="email"
                name="email"
                placeholder="Email"
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Control
                type="password"
                name="password"
                placeholder="Password"
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Control
                type="text"
                name="role"
                placeholder="Role"
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Control
                type="text"
                name="address"
                placeholder="Address"
                onChange={handleChange}
              />
            </Form.Group>

            <div className="d-grid mb-3">
              <Button
                variant="primary"
                onClick={register}
              >
                Register
              </Button>
            </div>

            <div className="d-grid">
              <Button
                variant="outline-success"
                onClick={() =>
                  navigate("/login")
                }
              >
                Already have an account? Login
              </Button>
            </div>

          </Form>
        </Card.Body>
      </Card>
    </Container>
  );
}

export default Register;