
import React, { useEffect, useState } from "react"
import { addPost, updatePost } from "../api/PostApi"
import "./Form.css"   // 👈 yahan CSS import karna na bhoolna

const Form = ({ data, setData, updateDataApi, setUpdateDataApi }) => {
  const [addData, setAddData] = useState({
    title: "",
    body: "",
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setAddData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const addPostData = async () => {
    let res = await addPost(addData);
    if (res.status === 201) {
      setData([...data, res.data]);
      setAddData({ title: "", body: "" });
    }
  }
  //updatePostData
  const updatePostData = async () =>{
    try {
      const res =   await updatePost(updateDataApi.id, addData);
      if (res.status === 200){
      setData((prev) =>{
        return prev.map((currEl) =>{
          return currEl.id === res.data.id ? res.data : currEl;
        })
      })
      setAddData({ title: "", body: "" });
      setUpdateDataApi({})
    }
      
    } catch (error) {
      console.log(error)
      
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    const action = e.nativeEvent.submitter.value;
    if(action === "Add"){
    addPostData();
    } 
    else if(action ==="Edit"){
        updatePostData();
    }
  }
  let isEmpty = Object.keys(updateDataApi).length === 0;

  useEffect(() => {
       updateDataApi && 
       setAddData({
        title:updateDataApi.title || "",
        body:updateDataApi.body || ""
       });
  },[updateDataApi]);

  return (
    <form onSubmit={handleSubmit} className="form-container">
      <h2 className="form-title">Create New Post</h2>

      <input
        type="text"
        name="title"
        value={addData.title}
        onChange={handleChange}
        placeholder="Enter title"
        className="form-input"
      />

      <textarea
        name="body"
        value={addData.body}
        onChange={handleChange}
        placeholder="Enter body"
        className="form-textarea"
      />

      <button type="submit" className="form-btn" value={isEmpty ? "Add":"Edit"}>{isEmpty ? "Add":"Edit"}</button>
    </form>
  )
}

export default Form
