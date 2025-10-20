import React, { useEffect } from "react";
import Form from "./Form";

const Modal = ({ closeModal }) => {

    useEffect(()=>{
        document.body.style.overflowY ='hidden';
     return () =>{
              document.body.style.overflowY ='scroll';
     }
    }, [])
  return (
    <>
      {/*  <div className="modal-wrapper" onClick={closeModal}></div> */}
      <div className="modal-container">
      <div className="label">
          <label>Edit your post:       
           <textarea
            name="postContent"
            defaultValue="I really enjoyed biking yesterday!"
            rows={4}
            cols={40}
          />
          </label>
        </div> 
       {/*  <button onClick={closeModal}>Accept it</button> */}
      </div>
    </>
  );
};

export default Modal;
