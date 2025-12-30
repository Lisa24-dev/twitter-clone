import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { jwtDecode } from "jwt-decode";

const BASE_URL = 'https://e5193846-4fa9-4f3a-97f7-ebd15bb883d4-00-277j51nqpt26o.pike.replit.dev';

export const savePost = createAsyncThunk('posts/savePost',
    async (postContent) => {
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
    }
)

export const fetchPostsByUser = createAsyncThunk('/posts/fetchPostsByUser',
    async (userId) => {
        const response = await fetch(`${BASE_URL}/posts/user/${userId}`)
        return response.json()
    }
);

const postsSlice = createSlice({
    name: 'posts',
    initialState: { posts: [], loading: true },
     // Synchronous
    reducers: {},
    // Asynchronous
    extraReducers: (builder) => {
        builder.addCase(fetchPostsByUser.fulfilled, (state, action) => {
            state.loading = false;
            state.posts = action.payload
        }),
        
        builder.addCase(savePost.fulfilled, (state, action) => {
            state.posts = [action.payload, ...state.posts]
        })
    },
});

export default postsSlice.reducer;