import { useEffect, useState } from "react";
import axios from "axios"//thirt party library for api handling

const Useeffectdemo = () => {
  const [apidata, setData] = useState([])//trakes the state value
  const [count, setCount] = useState(0)
  const [apiValue, setApi] = useState("posts")
  const [inpVal,setInpval]=useState("custom name")
  // console.log("i am first");
  useEffect(() => {//to perform side effects
    console.log("i am from use effect");
    // axios.get("https://jsonplaceholder.typicode.com/posts")
    //   .then(res => res.data.map(val=>console.log(val)))
    //   .catch(err => console.log(err))

    axios.get(`https://jsonplaceholder.typicode.com/${apiValue}`)
      .then(res => setData(res.data))
      .catch(err => console.log(err))
      document.getElementsByTagName("title")[0].innerHTML=apiValue//dom manuplation
  }, [apiValue,inpVal])
  const handleCount = () => {
    setCount(count + 1)
  }
  const handlepost = (val) => {
    setApi(val)
  }
  // console.log("i am last")
  return (
    <div>useeffectdemo
      {console.log("i am jsx")}
      {/* {console.log(apidata)} */}
      <button onClick={handleCount}>{count}</button>
      <button onClick={() => handlepost("posts")}>posts</button>
      <button onClick={() => handlepost("comments")}>comments</button>
      <button onClick={() => handlepost("albums")}>albums</button>
      {
        <ul>
          {apidata.map((val) =>
            <li key={val.id}>
              {/* <h3>Id: {val.userId}</h3> */}
              <p>Title: {val.title}</p>
              {/* <p>Body: {val.body}</p> */}
            </li>
          )}
        </ul>
      }
    </div>
  )
}

export default Useeffectdemo