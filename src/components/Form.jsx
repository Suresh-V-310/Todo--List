import React, { useEffect, useState } from 'react'
import "./Form.css"
import { toast, ToastContainer } from 'react-toastify';
const Form = () => {
    const [item,setitem] = useState('');
    const [todo,settodo]=useState([]);
    function han(e){
        // console.log(e.target.value)
        setitem(e.target.value);
    }
    function add(e){
        e.preventDefault();
        if(item.length===0){
            toast.error("Please enter a valid item");
            return;
        }
        settodo([...todo,{
            complted:false,
            title:item,
        }]);
        console.log(todo);
        setitem('');
    }
    function logs(){
        toast.info(`${todo.length} items having `)
        return 
    };
   
    
    useEffect(()=>{
        if(todo.length>0){
        logs();
        }
    },[todo]);
    
    function del(i){
            const taskfilter = todo.filter((t,ind)=>ind!=i);
            settodo(taskfilter);
    }
    function complted(i){
       const update =todo.map((t,ind)=>{
        if(ind===i){
            t.complted=true;
        }
        return t;
       })
       settodo(update);
    }
  return (
    <div>
       <section>
        <div className="main1">
         <form  onSubmit={add}>
            <input type="text" value={item} onChange={han} />
            <button><i className="fa-solid fa-plus"></i></button>
         </form>
         <ul>
           
               {todo.map((t,i)=>(
                <li key={i}>
                    {
                     t.complted ?<p><strike>{t.title}</strike></p>:<p>{t.title}</p>
                    }
                    <p>{i}</p>
            
                    <button className='b1' onClick={()=>complted(i)}><i className="fa-solid fa-check"></i></button>
                    <button className='b2' onClick={()=>del(i)}><i className="fa-solid fa-trash"></i></button>
            
                </li>))}
            
         </ul>
        </div>
         
       </section>
    </div>
  )
}

export default Form
