import { useState } from 'react';
import { data } from './data.jsx';
import './App.css'

function App() {
  const [languages, setLanguages] = useState(0);
  const{id, name, description, image} = data[languages];
  
  const previousLanguage =()=> {
     if(languages > 0) {
      setLanguages(languages-1 ) 
     }
      else {
        setLanguages(data.length-1)
      }
     }

  const nextLanguage =()=> {
    if(languages < data.length-1) {
      setLanguages(languages +1);
    } else {
      setLanguages(0);
    }
  }

  return (

   <div className='mainContainer'>
    <div className='container'>
      <h2>You have {data.length} programming languages to learn</h2>
    </div>

    <div className='container'>
      <h1>{name}</h1>
    </div>

    <div className='container'>
      <img src={image} width="400px" alt="picture" />
    </div>

    <div className='container'>
      <p>{description}</p>
    </div>

    <div className='btn container'>
      <button onClick={previousLanguage}>Previous</button>
      <button onClick={nextLanguage}>Next</button>
    </div>

   </div>
  )
}

export default App;
