import { useState } from 'react'
import './App.css'

function App() {
  

  return (
    <>
     <h1 className='customClass'>Hello!!!</h1>
     
     <div className='d-flex flex-column gap-3'>
      <label className='labelCustom fs-3' htmlFor="myInput">Type something</label>
      <input className='mx-5 customInput rounded-3 border border-5 border secondary' id='myInput' type="text" />
     </div>
    </>
  )
}

export default App
