import { useEffect, useState } from 'react'
import Die from './components/Die'

function App() { 

// 12:04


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

    console.log(generateAllNewDice())



  



  return (
    
      <main className=' '>
        <div className='dice-container'>
            <Die value={0}></Die>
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
 