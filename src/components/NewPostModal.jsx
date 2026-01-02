// import { jwtDecode } from "jwt-decode";
import { useState, useContext } from "react";
import { Button, Form, FormControl, FormGroup, Modal, ModalBody, ModalFooter, ModalHeader } from "react-bootstrap";
import { savePost } from "../features/posts/postsSlice";
import { AuthContext } from "./AuthProvider";
import { useDispatch } from "react-redux";

export default function NewPostModal ({show, handleClose}){
    const [postContent, setPostContent] = useState('');
    const [file, setFile] = useState(null);
    const dispatch = useDispatch();
    const { currentUser } = useContext(AuthContext);
    const userId = currentUser.uid;

    const handleSave = () => {
        dispatch(savePost({userId, postContent, file}));
        handleClose();
        setPostContent('');
        setFile(null);
        
        /* Get stored JWT token
        const token = localStorage.getItem('authToken');

        // Decode the token to fetch user ID
        const decode = jwtDecode(token);
        const userId = decode.id  // May change depending on how the server encodes the token

        const data = {
            title: "Post Title",
            content: postContent,
            user_id: userId,
        };

        axios
        .post('https://e5193846-4fa9-4f3a-97f7-ebd15bb883d4-00-277j51nqpt26o.pike.replit.dev/posts', data)
        .then((response) => {
            console.log("Success: ", response.data);
            handleClose();
        })
        .catch((error) => {
            console.error("Error: ", error);
        });
        */
    }

    const handleFileChange = (e) => {
        setFile(e.target.files[0]);
    };

    return (
        <>
            <Modal show={show} onHide={handleClose}>
                <ModalHeader closeButton></ModalHeader>
                <ModalBody>
                    <Form>
                        <FormGroup controlId="postContent">
                            <FormControl placeholder="What is happening?" as={"textarea"} rows={3} value={postContent} onChange={(e) => setPostContent(e.target.value)} />
                            <br />
                            <FormControl type="file" onChange={handleFileChange} />
                        </FormGroup>
                    </Form>
                </ModalBody>
                <ModalFooter>
                    <Button variant="primary" className="rounded-pill" onClick={handleSave}>Tweet</Button>
                </ModalFooter>
            </Modal>
        </>
    )
}