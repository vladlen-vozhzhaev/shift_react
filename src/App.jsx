import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  //const [count, setCount] = useState(0)
  function handlerClick(){
    console.log("Кликнули по кнопке!")
  }
  function handlerDelete(id){
    console.log("Удаляем пользователя с ID: ", id)
  }

  return (
    <>
      <button onClick={handlerClick}>Click me</button>
      <hr/>
      <button onClick={()=>{handlerDelete(43)}}>delete</button>

      <form onSubmit={(event)=>{
        event.preventDefault();
        console.log("Форма отправлена!")
      }}>
        <input type="submit"/>
      </form>
    </>
  )
}

export default App
