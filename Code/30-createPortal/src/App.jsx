//import { createPortal } from 'react-dom'
import { useState } from 'react'
//import PortalTest from './PortalTest'
import Modal from './Modal';

function App() {

  const [open, setOpen] = useState(false);

  return (
    <div style={{padding:"30px"}}>
      {/* <h1>Hello inside root !</h1>
      { createPortal(<h1>Hello inside portal outside root !</h1>, document.body) } */}
      {/* <PortalTest /> */}

      <button onClick={() => setOpen(true)}>Open Modal</button>

      <Modal isOpen={open} onClose={() => setOpen(false)}>
        <h2>Hello from Modal</h2>
        <p>This is a simple modal without context.</p>
      </Modal>
    </div>
  )
}

export default App
