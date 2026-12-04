import { useState } from 'react'
import Die from './components/Die'

function App() { 

// 12:04


  function generateAllNewDice(){

    let randomNumberArray = []

    for(var i = 0; i < 10; i++) {
      let roll = Math.floor(Math.random() * 6) + 1
      randomNumberArray.push(roll)
    }

    return(
      randomNumberArray
    )
  }




  



  return (
    
      <main className=' '>
        <div className='dice-container'>
            <Die value={6}></Die>
            <Die value={6}></Die>
            <Die value={6}></Die>
            <Die value={4}></Die>
            <Die value={6}></Die>
            <Die value={6}></Die>
            <Die value={6}></Die>
            <Die value={1}></Die>
            <Die value={6}></Die>
            <Die value={6}></Die>
        </div>
        
      </main>
    
  )
}

export default App
 