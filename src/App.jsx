import { Suspense } from 'react'
import './App.css'
import Countries from './Countries/Countries'


const countresPromis = fetch("https://openapi.programming-hero.com/api/all")
  .then(res => res.json())

  
function App() {

  return (
    <>
      <Suspense fallback={<h3>Nadir vhai loading</h3>}>
        <Countries countresPromis={countresPromis}></Countries>
      </Suspense>
      
    </>
  )
}

export default App
