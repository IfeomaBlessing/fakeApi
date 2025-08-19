
import {useState} from 'react';
import {Link, useNavigate} from 'react-router-dom'

const Addtable = () => {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const navigate = useNavigate();

   const handleForm = async (e)=> {
    e.preventDefault();
    try{
      const response = await fetch ('http://localhost:8000/objects',{
        method:"POST",
        headers:{"content-type": 'applicaion/json'},
        body:JSON.stringify({name, phone})
      });
      if(response.ok){
        navigate("/")
      }
    } catch(error){
      console.error("there is amistake", error)
    }
   }

  return (
    <div>
     <input placeholder="name" value={name} onChange={e=>setName(e.target.value)}/>
     <input placeholder="phone" value={phone} onChange={e=>setPhone(e.target.value)}/>

     <div className="btn">
     <button onClick={handleForm}>Save</button>
     <Link to='/'>back</Link>
     </div>

    </div>
  );
}

export default Addtable;
