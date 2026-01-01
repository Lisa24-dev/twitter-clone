import { Button, Col, Image, Nav, Row, NavItem, Spinner } from "react-bootstrap";
import { NavLink } from "react-router-dom";
import ProfilePostCard from "./ProfilePostCard";
// import { jwtDecode } from "jwt-decode";
import { useEffect, useContext } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchPostsByUser } from "../features/posts/postsSlice";
import { AuthContext } from "./AuthProvider";

export default function ProfileMidBody (){
    // const [posts, setPosts] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');

    const url = "https://pbs.twimg.com/profile_banners/83072625/1602845571/1500x500";
    const pic = "https://pbs.twimg.com/profile_images/1587405892437221376/h167Jlb2_400x400.jpg";

    const posts = useSelector((store) => store.posts.post);
    const loading = useSelector((store) => store.posts.post);
    const dispatch = useDispatch();
    const {currentUser} = useContext(AuthContext);

    useEffect(() => {
        dispatch(fetchPostsByUser(currentUser.uid));
    }, [dispatch, currentUser]);

    /* Fetch posts based on user ID
    const fetchPosts = (userId) => {
        fetch(`https://e5193846-4fa9-4f3a-97f7-ebd15bb883d4-00-277j51nqpt26o.pike.replit.dev/${userId}`)
        .then((response) => response.json())
        .then((posts) => setPosts(data))
        .catch((error) => console.error("Error: ", error));
    };
    */

    /*
    // Give back an array of posts
    useEffect(() => {
        const token = localStorage.getItem("authToken");
        if (token){
            const decodedToken = jwtDecode(token);
            const userId = decodedToken.id;
            // fetchPosts(userId);
            dispatch(fetchPostsByUser(userId));
        }
    }, [dispatch]);
    */

    const handleSubmit = () => {}

    return (
        <Col sm={6} className="bg-light" style={{border: "1px solid lightgrey"}}>
            <Form className="submit">
                <input value={searchTerm} onSubmit={handleSubmit} placeholder="Search"></input>
            </Form>
            <Image src={url} fluid/>
            <br />
            <Image src={pic} roundedCircle style={{width: 150, position: "absolute", top: "140px", border: "4px solid #F8F9FA", marginLeft: 15}} />

            <Row className="justify-content-end">
                <Col xs="auto">
                    <Button className="rounded-pill mt-2" variant="outline-secondary">Edit Profile</Button>
                </Col>
            </Row>

            <p className="mt-5" style={{margin: 0, fontWeight: "bold", fontSize: "15px"}}>John</p>
            
            <p style={{marginBottom: "2px"}}>@john.doeminos</p>

            <p>I make my own sourdough pizza</p>

            <p>Chef</p>

            <p><strong>271</strong> Following <strong>610</strong> Followers </p>

            <Nav variant="underline" defaultActiveKey="/home" justify>
                <NavItem>
                    <NavLink eventKey="/home">Tweets</NavLink>
                </NavItem>
                <NavItem>
                    <NavLink eventKey="link-1">Replies</NavLink>
                </NavItem>
                <NavItem>
                    <NavLink eventKey="link-2">Highlights</NavLink>
                </NavItem>
                <NavItem>
                    <NavLink eventKey="link-3">Media</NavLink>
                </NavItem>
                <NavItem>
                    <NavLink eventKey="link-4">Likes</NavLink>
                </NavItem>
            </Nav>
            {loading && <Spinner className="mt-3 ms-3" variant="primary" animation="border" />}
            {posts.map((post) => (
                <ProfilePostCard key={post.id} post={post}/>
            ))}
        </Col>
    );
}