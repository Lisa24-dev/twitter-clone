import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { collection, getDocs, doc, getDoc, setDoc, updateDoc} from "firebase/firestore";
import { db, storage } from "../../firebase";
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
// import axios from "axios";
// import { jwtDecode } from "jwt-decode";

// const BASE_URL = 'https://e5193846-4fa9-4f3a-97f7-ebd15bb883d4-00-277j51nqpt26o.pike.replit.dev';

export const savePost = createAsyncThunk('posts/savePost',
    async ({userId, postContent, file}) => {
        /*
        const token = localStorage.getItem('authToken');
        const decode = jwtDecode(token);
        const userId = decode.userId

        const data = {
            title: '',
            content: 'postContent',
            user_id: userId
        }
       const response = await axios.post(`${BASE_URL}/posts`, data)
       return response.data // will be action.payload later
       */

       // Adding to database
      try {
        let imageUrl = "";
        console.log(file);
        if (file !== null){
            const imageRef = ref(storage, `posts/${file.name}`);
            const response = await uploadBytes(imageRef, file);
            imageUrl = await getDownloadURL(response.ref);
        }

        const postsRef = collection(db, `users/${userId}/posts`);
        const newPostRef = doc(postsRef)
        await setDoc(newPostRef, {content: postContent, likes: [], imageUrl})
        
        const newPost = await getDoc(newPostRef);
        const post = {
            id: newPost.id, ...newPost.data(),
        };
        return post;
      } catch (error){
        console.error(error);
        throw error;
      }
    }
)

export const fetchPostsByUser = createAsyncThunk('/posts/fetchPostsByUser',
    async (userId) => {
        /*
        const response = await fetch(`${BASE_URL}/posts/user/${userId}`)
        return response.json()
        */
        try {
            const postsRef = collection(db, `users/${userId}/posts`);
            const querySnapshot = await getDocs(postsRef);
            const docs = querySnapshot.docs.map((doc) => ({
                id: doc.id, ...doc.data(),
            }));

            return docs;
        } catch (error){
            console.error(error);
            throw error;
        }
    } 
);


export const likePost = createAsyncThunk("posts/likePost",
    async ({userId, postId}) => {
        try {
            const postRef = doc(db, `users/${userId}/posts/${postId}`);
            const docSnap = await getDoc(postRef);

            if (docSnap.exists()){
                const postData = docSnap.data();
                const likes = [...postData.likes, userId];

                await setDoc(postRef, {...postData, likes});
            }

            return {userId, postId}
        } catch (error){
            console.error(error);
            throw error;
        }
    });

export const removeLikeFromPost = createAsyncThunk("posts/removeLikeFromPost",
    async ({userId, postId}) => {
        try {
            const postRef = doc(db, `users/${userId}/posts/${postId}`);
            const docSnap = await getDoc(postRef);

            if (docSnap.exists()){
                const postData = docSnap.data();
                const likes = postData.likes.filter((id) => id !== userId);

                await setDoc(postRef, {...postData, likes});
            }

            return {userId, postId}
        } catch (error){
            console.error(error);
            throw error;
        }
    });


export const updatePost = createAsyncThunk("posts/updatePost",
    async ({userId, postId, newPostContent, newFile}) => {
        try {
            // Upload the new file to the storage if it exists and get its URL
            let newImageUrl;
            if (newFile){
                const imageRef = ref(storage, `posts/${newFile.name}`);
                const response = await uploadBytes(imageRef, newFile);
                newImageUrl = await getDownloadURL(response.ref);
            }

            // Reference an existing post
            const postRef = doc(db, `users/${userId}/posts/${postId}`);
            // Get current post data
            const postSnap = await getDoc(postRef)
            if (postSnap.exists){
                const postData = postSnap.data();
                // Update the post content and the image URL
                const updatedData = {
                    ...postData,
                    content: newPostContent || postData.content,
                    imageUrl: newImageUrl || postData.imageUrl,
                };

                // Update the existing document in the firestore
                await updateDoc(postRef, updatedData);
                // Return the post with updated data
                const updatedPost = {id: postId, ...updatedData};
                return updatePost;
            } else {
                throw new Error("Post does not exist");
            }
        } catch (error){
            console.error(error);
            throw error;
        }
    });

const postsSlice = createSlice({
    name: 'posts',
    initialState: { posts: [], loading: true },
     // Synchronous
    reducers: {},
    // Asynchronous
    extraReducers: (builder) => {
        builder
        .addCase(fetchPostsByUser.fulfilled, (state, action) => {
            state.loading = false;
            state.posts = action.payload
        })
        .addCase(savePost.fulfilled, (state, action) => {
            state.posts = [action.payload, ...state.posts]
        })
        .addCase(likePost.fulfilled, (state, action) => {
            const {userId, postId} = action.payload;
            const postIndex = state.posts.findIndex((post) => post.id === postId);

            if (postIndex !== -1){
                state.posts[postIndex].likes.push(userId);
            }
        })
        .addCase(removeLikeFromPost.fulfilled, (state, action) => {
            const {userId, postId} = action.payload;
            const postIndex = state.posts.findIndex((post) => post.id === postId);

            if (postIndex !== -1){
                state.posts[postIndex].likes = state.posts[postIndex].likes.filter(
                    (id) => id !== userId
                );
            }
        })
        .addCase(updatePost.fulfilled, (state, action) => {
            const updatedPost = action.payload;
            const postIndex = state.posts.findIndex(
                (post) => post.id === updatePost.id
            );
            if (postIndex !== -1){
                state.posts[postIndex] = updatedPost;
            }
        });
    },
});

export default postsSlice.reducer;