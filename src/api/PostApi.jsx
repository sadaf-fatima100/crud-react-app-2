
import axios from "axios";


let api = axios.create({
    baseURL : "https://jsonplaceholder.typicode.com/",

});


// get method


export const  getPost = () =>{
    return api.get('/posts')

}

//delete method 
export const deletePost = (id) =>{
     return api.delete(`/posts/${id}`);

}


// api/PostApi.jsx
export const addPost = (newPost) => {
    return api.post('/posts', newPost);
  };
   

  export const updatePost = (id, updatedPost) => {
    return api.put(`/posts/${id}`, updatedPost);
  };
  