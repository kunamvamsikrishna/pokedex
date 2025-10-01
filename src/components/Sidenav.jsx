import React, { useState } from 'react'
import {first151Pokemon, getFullPokedexNumber} from '../utils'
export default function Sidenav({selectedpoke,setselectedpoke}) {
  const [search,setsearch] = useState('')
  const filteredpoke = first151Pokemon.filter((e,index)=>{
    if (getFullPokedexNumber(index).toString().includes(search)) {return true}
    if (e.toLowerCase().includes(search.toLowerCase())) {return true}
    return false
  })
  return (
     <nav>
        <div className={'header'}>
         <h1 className="text-gradient">pokedex</h1>
          </div>
        <input type="text" placeholder='search' value={search} onChange={(e)=>{
            setsearch(e.target.value)
        }}/>
        {filteredpoke.map((poke,pokeindex)=>{
            return(
            <button onClick={()=>{
              setselectedpoke(first151Pokemon.indexOf(poke))
            }} key={pokeindex} className={'nav-card' + (pokeindex===selectedpoke ? 'nav-card-selected':'     ')}>
                <p>{getFullPokedexNumber(first151Pokemon.indexOf(poke))}</p>
                <p>{poke}</p>
            </button>
        )})}
       
     </nav>
  )
}
