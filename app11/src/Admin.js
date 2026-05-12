import { useDispatch, useSelector } from "react-redux"
import { addjava, salejava, addNjava, subNjava, adddsa, saledsa, addNdsa, subNdsa, addreact, subreact, addNreact, subNreact } from "./Bookslice";
import { useState } from "react"
 
const Admin=()=>
{
 
const book=useSelector((state)=>state.books)
   
let [nbk,setnbk]=useState();
 
   let dispatch=useDispatch()
 
  console.log(book)
  const handlebk=(e)=>
  {
setnbk(e.target.value)
  }
    return(<>
     
      <h1> ADMIN </h1>
      <h2> JAVA {book.java}      DSA {book.dsa}      REACT {book.react}</h2>
 
 
   <input type="number" placeholder="enter no of books" onChange={handlebk}/>
 
   
<h2>JAVA</h2>
<button onClick={() => dispatch(addjava())}>ADD JAVA</button>
<button onClick={() => dispatch(salejava())}>REMOVE JAVA</button>
<button onClick={() => dispatch(addNjava(nbk))}>ADD N JAVA</button>
<button onClick={() => dispatch(subNjava(nbk))}>REMOVE N JAVA</button>
 
<br /><br />

<h2>DSA</h2>
<button onClick={() => dispatch(adddsa())}>ADD DSA</button>
<button onClick={() => dispatch(saledsa())}>REMOVE DSA</button>
<button onClick={() => dispatch(addNdsa(nbk))}>ADD N DSA</button>
<button onClick={() => dispatch(subNdsa(nbk))}>REMOVE N DSA</button>

<br /><br />

<h2>REACT</h2>
<button onClick={() => dispatch(addreact())}>ADD REACT</button>
<button onClick={() => dispatch(subreact())}>REMOVE REACT</button>
<button onClick={() => dispatch(addNreact(nbk))}>ADD N REACT</button>
<button onClick={() => dispatch(subNreact(nbk))}>REMOVE N REACT</button>

 
 
   
</>)
}
export default Admin