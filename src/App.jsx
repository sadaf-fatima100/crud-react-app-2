import React from 'react'
import Posts from './components/Posts'
import './App.css'   // CSS import karna na bhoolna

const App = () => {
  return (
    <div className="app-container">
      <h1 className="app-title">My Blog Posts</h1>
      <Posts />
    </div>
  )
}

export default App
