import { useEffect, useState } from 'react'
import Die from './components/Die'
import { nanoid } from 'nanoid'

function App() { 


  


  const[dieNumbers, setDieNumbers] = useState(generateAllNewDice())

   
if(dieNumbers.every(die => die.isHeld) && dieNumbers.every(die => (die.value === dieNumbers[0].value))){
    console.log("Game Won!")
  }
  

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
        <button onClick={rollDice} className='border-4 bg-blue-300 h-15 w-20'>ROLL</button>
      </main>
    
  )
}

export default App
 