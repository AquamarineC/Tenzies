import { useEffect, useState } from 'react'
import Die from './components/Die'
import { nanoid } from 'nanoid'

import { useWindowSize } from 'react-use'
 
import Confetti from 'react-confetti'

function App() { 


  


  const[dieNumbers, setDieNumbers] = useState(generateAllNewDice())

  const { width, height } = useWindowSize()

   const gameWon = (dieNumbers.every(die => die.isHeld) && dieNumbers.every(die => (die.value === dieNumbers[0].value)))
  

  function generateAllNewDice(){

    const randomNumberArray = [] 

    for(var i = 0; i < 10; i++) {
      const roll = Math.floor(Math.random() * 6) + 1
      randomNumberArray.push({value: roll , 
                              isHeld: false, 
                              id: nanoid()
                            })   

    } 
    return(
      randomNumberArray 
      
    )
  }

  function rollDice (){
    setDieNumbers (prev => prev.map(die => 
       die.isHeld ? die : 
          {...die, value: Math.floor(Math.random() * 6) + 1})
      )
       

    }
  

  function hold(id){
      setDieNumbers(prev =>{
        return prev.map(die => 
          {if (id === die.id){
            return {...die, isHeld: !die.isHeld}
          } else {
            return die
          }
        
          }
          )
      }
      )
      
  }
   

  return (
    
      <main className=' '>
        <h1 className="title">Tenzies</h1>
            <p className="instructions">Roll until all dice are the same. Click each die to freeze it at its current value between rolls.</p>
        <div className='dice-container'>
          {dieNumbers.map(item => <Die hold={hold} id={item.id} key={item.id} value={item.value} isHeld={item.isHeld}/>)}

        </div>
        <button onClick={rollDice} className='text-nowrap border-4 bg-blue-300 w-26 h-10 '>{gameWon ? "New Game" : "ROLL"}</button>
        {gameWon ? <Confetti
            width={width}
            height={height}
              /> : null} 
      </main>
    
  )
}

export default App
 