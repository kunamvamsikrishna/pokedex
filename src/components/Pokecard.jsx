import React, { useEffect, useState } from 'react'
import { getFullPokedexNumber, getPokedexNumber } from '../utils';
import TypeCard from './TypeCard';
import Modal from './Modal';

export default function Pokecard({ selectedpoke }) {
  const [data, setdata] = useState(null);
  const [loading, setloading] = useState(false);
  const [skill,setskill] = useState(null)
  const {name,types,stats,moves,sprites} = data || {}
  const [loadingskill,setloadingskill] = useState(false)
  const spritimg = Object.values(sprites || {}).filter(url=>url)
  

async function fetchmovedata(move,moveurl){
    if (loadingskill || !localStorage || !moveurl) {return}
    let c={}
    if (localStorage.getItem("pokemon-moves")) {
      c= JSON.parse(localStorage.getItem("pokemon-moves"))
    }

    if ( move in c ){
      setskill(c[move])
      console.log("found in cache")
      return;
    }
    try{
      setloadingskill(true);
      const  res = await fetch(moveurl)
      const movedata = await res.json();
      console.log("fectched move from api",movedata)
      const des = movedata?.flavor_text_entries.filter(
        val=>{
          return val.version_group.name = 'firered-leafgreen'
        }
      )[0]?.flavor_text
      const skilldata= {
        name:move,
        des:des
      }
      setskill(skilldata)
      c[move]=skilldata
      localStorage.setItem('pokemon-moves',JSON.stringify(c))

    }catch(err){
      console.log(err)
    }finally{
      setloadingskill(false)
    }

}
  useEffect(() => {
    if (loading) return;

    let cache = {};
    if (localStorage.getItem("pokedex")) {
      cache = JSON.parse(localStorage.getItem("pokedex"));
    }

    if (selectedpoke in cache) {
      setdata(cache[selectedpoke]);
      console.log("✅ Found pokemon in cache:", cache[selectedpoke]);
      return;
    }

    async function fetchpokedata() {
      setloading(true);
      try {
        const baseurl = "https://pokeapi.co/api/v2/";
        const suffix = "pokemon/" + getPokedexNumber(selectedpoke);
        const finalurl = baseurl + suffix;

        console.log("🔗 Fetching from:", finalurl);

        const res = await fetch(finalurl);
        console.log("📡 Response object:", res);

        const pokedata = await res.json();
        console.log("✅ API data received:", pokedata);

        setdata(pokedata);

        // Save to cache
        cache[selectedpoke] = pokedata;
        localStorage.setItem("pokedex", JSON.stringify(cache));
      } catch (e) {
        console.log("❌ Error:", e.message);
      } finally {
        setloading(false);
      }
    }

    fetchpokedata();
  }, [selectedpoke]);

  

  if (loading){
    return(
        <><h1>Loading....</h1></>
    )
  }

  return (
    <div className='poke-card'> 

  {skill && ( <Modal handleclosemodel={()=>{setskill(null)}}>
      <div>
        <h6>Name</h6>
        <h2 className='skill-name'>{skill.name}</h2>
      </div>
      <div>
        <h6>Description</h6>
        <p>{skill.des}</p>
      </div>
      
    </Modal>)}
       <div>
        <h2>{name}</h2>
       </div>
       <div className='type-container'>
        {types?.map((type,index)=>{
          return (
            <TypeCard  key={index} type={type?.type?.name}/>
          )
        })}
       </div>
       <img src={"/pokemon/"+getFullPokedexNumber(selectedpoke)+'.png'} className="default-img" alt={getFullPokedexNumber(selectedpoke)} />
       <div className='img-container'>
        {spritimg.map((spriteurl,index)=>{
          // const imgurl = sprites[spriteurl];
          console.log(spriteurl)
          console.log(spriteurl)
          return(
           <img key={index} src={spriteurl}/>
        )})}
        </div>
        <h3>Stats</h3>
        <div className='stats-card'>
           
          {stats?.map((statobj,index)=>{
            const {stat,base_stat} = statobj;
            return(
                <div key={index} className='stat-item'>
                  <p>{stat?.name.replaceAll('-',' ')}</p>
                  <h4>{base_stat}</h4>
                   </div>
            )
          })}
        </div>
        <h3>Moves</h3>
          <div className='pokemon-move-grid'>
            {moves?.map((move,index)=>{
              return(
                <button className='button-card pokemon-move' key={index} onClick={()=>{fetchmovedata(move?.move?.name,move?.move?.url)}}> 
                <p>{move?.move?.name}</p>
                </button>
              )
            })}
          </div>

    </div>
  );
}
