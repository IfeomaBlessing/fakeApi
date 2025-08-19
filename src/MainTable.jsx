import {useState, useEffect} from 'react';
import {Link} from 'react-router-dom'

const MainTable = () => {
   const [values, setValues] = useState([])
    useEffect(() => {

        const useJson = async()=>{
            try {
                const response = await fetch ('http://localhost:8000/objects')
                const data = await response.json()

                setValues (data)
            } catch (error) {
                console.error('There is a mistake', error)
            }
        }
        useJson();
    }, [])

  return (
    <div>
      <div className="table">
        {values.map((value)=>(
                <div key={value.id}>
                <h3>{value.name}</h3>
                <p>{value.phone}</p>
              </div>
        ))}
       

        <div className="btn">

            <Link to='/objects/create'>Add</Link>
            
            <button>Edit</button>
            <button>Delete</button>
        </div>
      </div>
    </div>
  );
}

export default MainTable;
