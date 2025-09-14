import { useState } from "react"
import Useeffect2 from "./components/useeffect2"
import Useeffectdemo from "./components/useeffectdemo"
import Task1 from "./tasks/task1"
import Task2 from "./tasks/task2"
import Task3 from "./tasks/task3"


// function App() {
//   const [isPresent, setPreasent] = useState(true)
//   const handleShow = () => {
//     setPreasent(!isPresent)
//   }
//   return (
//     <>
//       <h1>app</h1>
//       {/* <Useeffectdemo /> */}
//       <button onClick={handleShow}>hide</button>
//       {isPresent && <Useeffect2 />}

//     </>
//   )
// }


function App() {
  const [isPresent, setPresent] = useState(true)
  const handleShow = () => {
    setPresent(!isPresent)
  }
  return (
    <>
      <button onClick={handleShow}>Hide</button>
      {isPresent && <Task1 />}

      <Task2 />
      <Task3 />
    </>
  )
}

export default App
