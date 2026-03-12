import {useState} from 'react'
import List from './compenent/List'

export default function Test() {
    const [ show ,setshow] = useState(false)
  
    return(
<>   
    <h1 className='bg- rounded-xl p-6 w-80'>{show ? <List/> :`hello amine sakhri`}</h1> 
<button className='bg-white shadow-lg rounded-xl p-6 w-80' onClick={() => setshow(!show)}>
  {show ? "Hide List" : "Show List"}
</button>
</>

)
}


  


 