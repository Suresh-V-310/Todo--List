import { toast } from 'react-toastify'
import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { ToastContainer } from 'react-toastify'
import Form from './components/Form.jsx'
function App() {
  const [count, setCount] = useState(0)

   function notify(){
    toast.success("Wow so easy!")
    toast.error("Wow so easy!")
    toast.warning("Wow so easy!")
    toast.info("Wow so easy!")
    toast("Wow so easy!")
  }

  return (
    <>
    <ToastContainer autoClose={2000} position='top-center' />
      {/* <div>
        <h1>Notification</h1>
        <button onClick={notify}>Click</button>
        
      </div> */}
      <div className="main2">
      <Form></Form>
      </div>
    </>
  )
}

export default App
