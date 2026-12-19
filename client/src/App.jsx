import { Navigate, Route, Routes } from 'react-router-dom'
import Authpage from './pages/Authpage'
import { AuthLayout, GuestLayout } from './pages/layoutpage'
import Homepage from './pages/Homepage'
import Builderpage from './pages/Builderpage'
import Previewpage from './pages/Previewpage'

const App = () => {
  return (
  <Routes>
    {/*Login Routes */}
    <Route element={<GuestLayout/>}>
      <Route path='/login' element={<Authpage mode="login"/>}/>
      <Route path='/register' element={<Authpage mode="register"/>}/>
    </Route>

    {/*Protected Routes */}
    <Route element={<AuthLayout/>}>
      <Route path='/' element={<Homepage/>}/>
      <Route path='/builder/:id' element={<Builderpage/>}/>
      <Route path='/preview/:id' element={<Previewpage/>}/>
      
    </Route>
  {/*Catch-all*/}
  <Route path='*' element={<Navigate to ="/" replace />}/>

  </Routes>
  )
}

export default App
