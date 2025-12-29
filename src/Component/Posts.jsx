import React, { useState, useEffect } from "react";
import { getPost, deletePost } from "../Api/PostApi";
import FormData from "./FormData";
import "../App.css";

const Posts = () => {
  const [apiData, setApiData] = useState([]);
  const [updateDataApi, setUpdateDataApi] = useState({});

  const getPostApi = async () => {
    const res = await getPost();
    setApiData(res.data);
  };

  useEffect(() => {
    getPostApi();
  }, []);

  const handleDelete = async (id) => {
    try {
      await deletePost(id);

      setApiData((prevData) => prevData.filter((curPost) => curPost.id !== id));
    } catch (error) {
      console.log(error);
    }
  };

  const handleUpdate = (curElem) => setUpdateDataApi(curElem);

  return (
    <div className="app-container">
      <section className="form-wrapper">
        <FormData
          data={apiData}
          setData={setApiData}
          updateDataApi={updateDataApi}
          setUpdateDataApi={setUpdateDataApi}
        />
      </section>

      <section className="posts-wrapper">
        <ol>
          {apiData.map((curElem,index) => {
            const { id, title, body } = curElem;
            return (
              <li key={curElem.id} className="post-card">
                <span className="post-number">#{index + 1}</span>

                <p className="post-title">Title: {title}</p>
                <p className="post-body">Body: {body}</p>

                <div className="post-actions">
                  <button className="btn" onClick={() => handleUpdate(curElem)}>
                    Edit
                  </button>
                  <button
                    className="btn btn-delete"
                    onClick={() => handleDelete(curElem.id)}
                  >
                    Delete
                  </button>
                </div>
              </li>
            );
          })}
        </ol>
      </section>
    </div>
  );
};

export default Posts;
