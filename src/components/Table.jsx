import React, { useEffect, useState } from "react";
import axios from "axios";

const Table = () => {
  const [data, setData] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [updatename, setUpdateName] = useState("");
  const [updateemail, setUpdateEmail] = useState("");
  const [comment, setComment] = useState("");
  const [editId, setEditId] = useState(-1);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    axios
      .get("http://localhost:3000/users")
      .then((res) => setData(res.data))
      .catch((err) => console.log(err));
  }, []);

  const handleSubmit = (event) => {
    event.preventDefault();
    const id = data.length + 1;
    axios
      .post("http://localhost:3000/users", {
        id: id,
        name: name,
        email: email,
        comment: comment,
      })
      .then((res) => {
        location.reload();
      })
      .catch((err) => console.log(err));
  };

  const handleEdit = (id) => {
    axios
      .get("http://localhost:3000/users/" + id)
      .then((res) => {
       location.reload()
        setUpdateName(res.data.name);
        setUpdateEmail(res.data.email);
        setComment(res.data.comment);
      })
      .catch((err) => console.log(err));
    setEditId(id);
  };

  const handleUpdate = () => {
    axios
      .put("http://localhost:3000/users/" + editId, {
        id: editId,
        name: updatename,
        email: updateemail,
        comment: comment,
      })
      .then((res) => {
        console.log(res);
        //location.reload();
        setEditId(-1);
      })
      .catch((err) => console.log(err));
  };



  return (
    <>
      <div>
        <form onSubmit={handleSubmit}>
          <label htmlFor="name"> Name : </label>
          <input
            type="text"
            placeholder="Enter Name"
            name="name"
            onChange={(event) => setName(event.target.value)}
          ></input>

          <label htmlFor="email">Email : </label>
          <input
            type="email"
            placeholder="Enter Email"
            name="email"
            onChange={(event) => setEmail(event.target.value)}
          ></input>
          {showModal && <Modal closeModal={handleModal} />}

          <button type="submit">Submit</button>
        </form>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Comment</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item, index) =>
              item.id === editId ? (
                <tr key={index}>
                  <td>{item.id}</td>
                  <td>
                    <input
                      type="text"
                      value={updatename}
                      onChange={(event) => setUpdateName(event.target.value)}
                    />
                  </td>
                  <td>
                    <input
                      type="text"
                      value={updateemail}
                      onChange={(event) => setUpdateEmail(event.target.value)}
                    />
                  </td>
                  <td>
                    <textarea
                    value={comment}
                      name="comment"
                      placeholder="Add Comment Here ..."
                      rows={1}
                      cols={1}
                       
                      onChange={(event) => setComment(event.target.value)}
                    ></textarea>
                  </td>
                  <td>
                    <button onClick={handleUpdate}>Update</button>
                  </td>
                </tr>
              ) : (
                <tr key={index}>
                  <td>{item.id}</td>
                  <td>{item.name}</td>
                  <td>{item.email}</td>
                  <td>{item.comment}</td>
                  <td>
                    {/* <button onClick={() => handleEdit(item.id)}>Edit</button> */}

                    <button
                      onClick={() => {
                        /*   setShowModal(true) */
                        handleEdit(item.id);
                      }}
                    >
                      Edit
                    </button>
                  </td>
                </tr>
              )
            )}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default Table;
