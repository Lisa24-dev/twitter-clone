import {Button, Col, Form, FormControl, FormGroup, Image, Modal, ModalBody, Row} from 'react-bootstrap';
import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import useLocalStorage from 'use-local-storage';
import { useNavigate } from 'react-router-dom';
import { createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword, signInWithPopup } from 'firebase/auth';
import { AuthContext } from '../components/AuthProvider';
import { GoogleAuthProvider } from "firebase/auth"; 

export default function AuthPage (){
    const loginImage = "https://sig1.co/img-twitter-1"
    // const url = "https://e5193846-4fa9-4f3a-97f7-ebd15bb883d4-00-277j51nqpt26o.pike.replit.dev";
    const [modalShow, setModalShow] = useState(null);
    const handleShowSignUp = () => setModalShow('SignUp');
    const handleShowLogin = () => setModalShow('Login');
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    // const [authToken, setAuthToken] = useLocalStorage("authToken", "");
    const navigate = useNavigate();

    const auth = getAuth();
    const { currentUser } = useContext(AuthContext);

    useEffect(() => {
        if(currentUser) navigate('/profile')
    }, [currentUser, navigate])

    /*
    useEffect(() => {
        if (authToken){
            navigate("/profile");
        }
    }, [authToken, navigate]);
    */

    const handleSignUp = async (e) => {
        e.preventDefault();
        try {
            const res = await createUserWithEmailAndPassword(auth, username, password)
            console.log(res.user)
            /*
            const res = await axios.post(`${url}/signup`, {username, password});
            console.log(res.data);
            */
        } catch (error){
            console.error(error);
        }
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            await signInWithEmailAndPassword(auth, username, password)

            /*
            const res = await axios.post(`${url}/login`, {username, password});
            if (res.data && res.data.auth === true && res.data.token){
                setAuthToken(res.data.token);
                console.log("Login was successful, token saved")
            }
            */
        } catch (error){
            console.error(error);
        }
    };

    const provider = new GoogleAuthProvider();
    const handleGoogleLogin = async (e) => {
        e.preventDefault();
        try {
            await signInWithPopup(auth, provider);
        } catch (error){
            console.error(error)
        }
    }
    
    const handleClose = () => setModalShow(null);

    return (
        <Row>
            <Col sm={6}>
                <Image src={loginImage} fluid/>
            </Col>
            <Col sm={6} className='p-4'>
                <i className='bi bi-twitter' style={{fontSize: 50, color: "dodgerblue"}}></i>
            
                <p className='mt-5' style={{fontSize: 64}}>Happening Now</p>
                <h1 className='mt-5' style={{fontSize: 31}}>Join Twitter Today!</h1>

                <Col sm={5} className='d-grid gap-2'>
                    <Button className='rounded-pill' variant='outline-dark' onClick={handleGoogleLogin}>
                        <i className='bi bi-google'></i>Sign Up With Google
                    </Button>
                    <Button className='rounded-pill' variant='outline-dark'>
                        <i className='bi bi-apple'></i>Sign Up With Apple
                    </Button>
                    <p style={{textAlign: "center"}}>or</p>
                    <Button className='rounded-pill' onClick={handleShowSignUp}>Create An Account</Button>
                    <p style={{fontSize: "12px"}}>By signing up, you agree to the Terms of Services and Privacy Policy including Cookie Use</p>


                    <p className='mt-5' style={{fontWeight: "bold"}}>Already have an account?</p>
                    <Button className='rounded-pill' variant='outline-primary' onClick={handleShowLogin}>Sign In</Button>
                </Col>
                <Modal show={modalShow !== null} onHide={handleClose}  animation={false} centered>
                    <ModalBody className='d-grid gap-2 px-5'>
                        <h2 className='mb-4' style={{fontWeight: "bold"}}>{modalShow === "SignUp" ? "Create your account" : "Log in to your account"}</h2>
                        <Form className='d-grid gap-2 px-5' onSubmit={modalShow === "SignUp" ? handleSignUp : handleLogin}>
                            <FormGroup className='mb-3' controlId='formBasicEmail'>
                                <FormControl type='email' placeholder='Enter your email' value={username} onChange={(e) => setUsername(e.target.value)}/>
                            </FormGroup>

                            <FormGroup className='mb-3' controlId='formBasicPassword'>
                                <FormControl type='password' placeholder='Password' value={password} onChange={(e) => setPassword(e.target.value)}/>
                            </FormGroup>
                            <p style={{fontSize: "12px"}}>
                                By signing up, you agree to the Terms of Service and Privacy Policy, including Cookie Use. SigmaTweets may use your contact information, including your email address and phone number for purposes outlined in our Privacy Policy, like keeping your account seceure and personalising our services, including ads. Learn more. Others will be able to find you by email or phone number, when provided, unless you choose otherwise here.
                            </p>
                            
                            <Button className='rounded-pill' type='submit'>{modalShow === "SignUp" ? "Sign Up" : "Log In"}</Button>
                        </Form>
                    </ModalBody>
                </Modal>
            </Col>
        </Row>
    );
};