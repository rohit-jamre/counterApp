import React ,{useState} from 'react'
import './counter.css'

const Counter = () => {
  const [count,setCount] = useState(0);
  return (
    <div className='counter-container'>
      <p id='para'>You have Clicked {count} Times</p>
      <button className='Click-button'onClick={()=>{setCount(count+1)}}>Click Me {setCount}  </button>
      <button className='Click-button'onClick={()=>{setCount(0)}}>Refresh {setCount}  </button>
    </div>
  )
}

export default Counter
