import { useState } from "react";
import Modal from "./Modal";

const ModalSearch = () => {
   /*  const[showModal, setShowModal] = useState(false); */
    const handleModal =()=> setShowModal(false);
    
  return (
    <>
     <div className="modal-search">
        <button onClick={()=> setShowModal(true)}>Search</button>
       </div>
     {showModal &&  <Modal closeModal={handleModal}/>}
    </>
  );
};

export default ModalSearch;
