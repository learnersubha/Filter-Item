import React, { useState } from 'react'

const App = () => {

    const Items = [ 'apple', 'banana', 'pinaple','papaiya', 'Graves', 'guhava']
    const [search, setSearch] = useState('')

    const searchItem = Items.filter(item =>item.toLowerCase().includes(search.toLocaleLowerCase()));

  return (
    <div>
      <input value={search} onChange={(e)=>{
          setSearch(e.target.value)
      }} type="text" />
      <ul>
          {searchItem.map(function(item, idx){
            return <li key={idx}>{item}</li>
          })}    
      </ul>
    </div>
  )
}

export default App
