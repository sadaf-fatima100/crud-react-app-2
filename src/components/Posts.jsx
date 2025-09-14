import React, { useEffect, useState } from 'react'
import { deletePost, getPost } from '../api/PostApi';
import Form from './Form';

const Posts = () => {
  const [data, setData] = useState([]);
  const[updateDataApi, setUpdateDataApi] = useState({})

  const getPostData = async () => {
    let res = await getPost();
    setData(res.data);
  }
  const handleDelete = async (id) =>{
    let del = await deletePost(id);
    console.log(del);
    setData(prevData => prevData.filter(post => post.id !== id));
  
  }

  const handleedit = (currEl)=>{
  setUpdateDataApi(currEl)
  }

  


  useEffect(() => {
    getPostData();
  }, []);   // dependency array

  return (
   <>
    <section>
      <Form data={data} setData={setData}
      updateDataApi={updateDataApi} setUpdateDataApi={setUpdateDataApi}
      />
    </section>
    <section className='posts-section'>
      {data.map((currEl) => {
        const { id, body, title } = currEl;
        return (
          <div className="post-card" key={id}>
            <h2 className="post-title"><span className="label">Title:</span> {title}</h2>
            <p className="post-body"><span className="label">Body:</span> {body}</p>
            <div className="btn-group">
              <button className="btn edit-btn" onClick={()=>{handleedit(currEl)}}>Edit</button>
              <button className="btn delete-btn" onClick={()=>{handleDelete(id)}}>Delete</button>
            </div>
          </div>
        )
      })}
    </section>
    </>
  )
}

export default Posts
