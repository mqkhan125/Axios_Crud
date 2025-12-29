import React, { useEffect, useState } from "react";
import { postData, updateData } from "../Api/PostApi";

const FormData = ({ data, setData, updateDataApi, setUpdateDataApi }) => {
  const [addData, setAddData] = useState({
    title: "",
    body: "",
  });

  const handleInput = (e) => {
    const { name, value } = e.target;
    setAddData({ ...addData, [name]: value });
  };

  const addPostData = async () => {
    const res = await postData(addData);
    if (res.status === 201) {
      setData([...data, { ...res.data, id: Date.now() }]);
      setAddData({ title: "", body: "" });
    }
  };

  useEffect(() => {
    updateDataApi &&
      setAddData({
        title: updateDataApi.title || "",
        body: updateDataApi.body || "",
      });
  }, [updateDataApi]);

  const updatePostData = async () => {
    try {
      const res = await updateData(updateDataApi.id, addData);

      if (res.status === 200) {
        setData((prev) =>
          prev.map((curElem) =>
            curElem.id === updateDataApi.id ? res.data : curElem
          )
        );

        setAddData({ title: "", body: "" });
        setUpdateDataApi({});
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const action = e.nativeEvent.submitter.value;

    if (action === "Add") addPostData();
    if (action === "Edit") updatePostData();
  };

  const isEmpty = Object.keys(updateDataApi).length === 0;

  return (
    <form className="form-wrapper" onSubmit={handleFormSubmit}>
      <div>
        <input
          className="form-input"
          type="text"
          name="title"
          placeholder="Add Title"
          autoComplete="off"
          value={addData.title}
          onChange={handleInput}
        />
      </div>

      <div>
        <input
          className="form-input"
          type="text"
          name="body"
          placeholder="Add Post"
          autoComplete="off"
          value={addData.body}
          onChange={handleInput}
        />
      </div>

      <button className="btn" type="submit" value={isEmpty ? "Add" : "Edit"}>
        {isEmpty ? "Add" : "Edit"}
      </button>
    </form>
  );
};

export default FormData;
