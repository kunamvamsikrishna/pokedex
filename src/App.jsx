import React, { useState } from 'react'
import Header from './components/Header'
import Sidenav from './components/Sidenav'
import Pokecard from './components/Pokecard'

export default function App() {
  const [selectedpoke,setselectedpoke] = useState(0);
  return (
   <>
   <Header/>
   <Sidenav selectedpoke={selectedpoke} setselectedpoke={setselectedpoke}/>
   <Pokecard selectedpoke={selectedpoke}/>
   </>
  )
}