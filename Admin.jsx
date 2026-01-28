
import { React,useState } from 'react'

const Admin = () => {
    const[count, setCount] = useState(10);
    const[click,setclick]=useState(0);
    const clickHandler=()=>{
        setCount(count+1);
        setclick(click+1);
    }
   

    return (
        <div>
            
            <h1>Admin Page</h1>
            <p>Count: {count}</p>
            <button onClick={clickHandler}>Increment</button>
            <div>You pressed the button {click} times.</div>
        </div>
    )
}

export default Admin
