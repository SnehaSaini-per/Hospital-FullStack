import Index from './Index.jsx'
import Navbar from './Navbar.jsx'
import Services from './Services.jsx'
import About from './About.jsx'
import Departments from './Departments.jsx'
import Doctors from './Doctors.jsx'
import Contact from './Contact.jsx'
import Form_book_appt from './Form_book_appt.jsx'
import Footer from './Footer.jsx'
import Signup from './Signup.jsx'
import Login from './Login.jsx'
import DrSnehaChatbot from './components/DrSnehaChatbot.jsx'
import DrSnehaFullPage from './components/DrSnehaFullPage.jsx'
import { DrSnehaProvider } from './context/DrSnehaContext.jsx'
import {BrowserRouter, Routes, Route} from 'react-router-dom'
function App() {
  return (
            <>
            <BrowserRouter>
            <DrSnehaProvider>
            <Navbar />
           <Routes>
              <Route path='/' element={<Index/>}/> 
              <Route path='/Index' element={<Index/>}/> 
              <Route path='/Services' element={<Services/>}/>
              <Route path='/About' element={<About/>}/>
              <Route path='/Departments' element={<Departments/>}/>
              <Route path='/Doctors' element={<Doctors/>}/>
              <Route path='/Contact' element={<Contact/>}/>
              <Route path='/Form_book_appt' element={<Form_book_appt/>}/>
              <Route path='/Signup' element={<Signup/>}/>
              <Route path='/Login' element={<Login/>}/>
              <Route path='/dr-sneha' element={<DrSnehaFullPage/>}/>
              <Route path='/chat' element={<DrSnehaFullPage/>}/>
            </Routes>
            <Footer/>
            <DrSnehaChatbot />
            </DrSnehaProvider>
            </BrowserRouter>
   </>
  )
}

export default App
