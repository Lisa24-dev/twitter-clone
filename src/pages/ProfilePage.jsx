import { Navbar, Container, Button, Row } from "react-bootstrap";
import { useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import useLocalStorage from "use-local-storage";
import ProfileSideBar from "../components/ProfileSideBar";
import ProfileMidBody from "../components/ProfileMidBody";
import { getAuth } from "firebase/auth";
import { AuthContext } from "../components/AuthProvider";
import { auth } from "../firebase";

export default function ProfilePage() {
  //const [authToken, setAuthToken] = useLocalStorage("authToken", "");
  const auth = getAuth();
  const navigate = useNavigate();
  const {currentUser} = useContext(AuthContext);

  useEffect(() => {
    if (!currentUser){
        navigate("/login"); // Redirect to login if user not logged in
    }
  }, [currentUser, navigate]);

  const handleLogout = () => {
    auth.signOut();
  };

  return (
    <>
      <Container>
        <Row>
            <ProfileSideBar handleLogout={handleLogout} />
            <ProfileMidBody />
        </Row>
      </Container>
    </>
  );
}