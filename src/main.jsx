import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Hello from './Hello.jsx'
import UserList from "./UserList.jsx";
import Card from "./Card.jsx";
import Counter from "./Counter.jsx";
import LoginForm from "./LoginForm.jsx";

const users = [
    {id: 1, name: "Анна"},
    {id: 2, name: "Петр"},
    {id: 3, name: "Мария"}
]

createRoot(document.getElementById('root')).render(
  <StrictMode>
      <LoginForm/>
      <LoginForm/>
      <Counter/>
  </StrictMode>,
)
