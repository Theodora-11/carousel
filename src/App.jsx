import InfiniteCarousel from './components/InfiniteCarousel.jsx'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import '../styles/style.css'


export default function App() {
  return(
    
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<InfiniteCarousel />} />
      </Routes>
    </BrowserRouter>
  )
}
