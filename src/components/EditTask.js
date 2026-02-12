import { Button, Modal } from 'react-bootstrap';
import React, { useState } from 'react';
import {  updateTask } from '../redux/TodoSlice';
import { useDispatch } from 'react-redux';
    const EditTask = ({id}) => {
    
     const [show, setShow] = useState(false);
const dispatch= useDispatch();
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
 const [edited, setEdited] = useState({
    title:"",
    description:"",
 })
  return (
    <div>
         <Button variant="primary" onClick={handleShow}>
        Edit Task
      </Button>

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Modal heading</Modal.Title>
        </Modal.Header>
        <Modal.Body className='inrps'>
            <input type='text' placeholder='enter task title'
           onChange={(e)=>{setEdited({...edited,title:e.target.value});
    }}
           />
          <input type='text' placeholder='enter task description'
             onChange={(e)=>{setEdited({...edited,description:e.target.value});
    }}
             />
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick= {()=>{handleClose();
          dispatch(updateTask({id:id,edited}))  }}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  )
}

export default EditTask