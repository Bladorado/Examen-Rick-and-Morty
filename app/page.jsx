"use client"
import CharacterCard from "@/components/CharacterCard";
import CharacterList from "@/components/CharacterList";
import Image from "next/image";

import { useEffect, useState } from "react";



export default function Home() {

  const [personajes, setPersonajes] = useState([])


  useEffect(() => {
    // Preparamos los datos para la llamada API 

    const url = `https://rickandmortyapi.com/api/character`;

    // Llamamos a la API 
    fetch(url)
      .then(res => res.json())
      .then(data => {
        console.log(data) // Importante el console.log() para ver 

        setPersonajes(data.results);
      });
  }, []); // El array vacío significa: "Hazlo solo una vez al cargar 



return (
  <div className="bg-amber-100 h-screen flex justify-between">

    <CharacterList personajes={personajes} setPersonajes={setPersonajes}/>
    <div className="bg-blue-50">

    <CharacterCard personajes={personajes} setPersonajes={setPersonajes} />
    </div>

  </div>
);
}
