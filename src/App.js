import logo from './logo.svg';
import './App.css';
import Weather from './weather';
import { BrowserRouter, Route, Routes } from 'react-router-dom';

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Weather />} />
          </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
