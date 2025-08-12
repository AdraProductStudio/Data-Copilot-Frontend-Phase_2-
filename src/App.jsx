import React from 'react'
import ChatFlow from './views/pages/ChatFlow'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Slide, ToastContainer, toast } from 'react-toastify';


const App = () => {
  return (
    <div>
      <BrowserRouter>
        <ToastContainer theme="light" />
        <Routes>
          <Route index path='/' element={<ChatFlow />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
