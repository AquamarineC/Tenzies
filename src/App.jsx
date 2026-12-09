import { useEffect, useState } from 'react'
import Die from './components/Die'

function App() { 


  const[dieNumbers, setDieNumbers] = useState(generateAllNewDice())

  useEffect(
      () => {
        setDieNumbers
      }
  ,[])


  function generateAllNewDice(){

    const randomNumberArray = []

    for(var i = 0; i < 10; i++) {
      const roll = Math.floor(Math.random() * 6) + 1
      randomNumberArray.push(roll)
    }
    return(
      randomNumberArray
    )
  }
 

  return (
    
      <main className=' '>
        <div className='dice-container'>
          {dieNumbers.map((num) => 
          <Die value = {num} />)}
        </div>
        
      </main>
    
  )
}

export default App
 