
import MainTable from './MainTable'
import Addtable from './Addtable'
import Edittable from './Edittable'
import {Routes, Route} from 'react-router-dom'

const App = () => {
  



  return (
    
    <div>
      <Routes>
    <Route path ='/' element={<MainTable/>}></Route>
    <Route path ='/objects/create' element={<Addtable/>}></Route>
    <Route path ='/objects/edit' element={<Edittable/>}></Route>
  </Routes>

   



    
   
    </div>
  )
}

export default App
