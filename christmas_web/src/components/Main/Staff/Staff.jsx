import React, { useEffect, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import PokemonCard from './PokemonCard';
import { render } from 'react-dom';
import { Audio } from 'react-loader-spinner'


const Staff = () => {

  const [pokemons, setPokemons] = useState([]); // El estado del componente esta vacio al iniciar

  useEffect(() => {
    const getPokemons = async () => {
      const resp = await fetch('https://pokeapi.co/api/v2/pokemon');
      const data = await resp.json();
      // Simulamos un retardo de 2 segundos
      await new Promise((resolve, reject) => setTimeout(resolve, 2000));
      setPokemons(data.results);  // Actualiza el estado de pokemons cuando termina la llamada a la api
    }
    getPokemons();
  }, []);

  const renderPokemons = () => {
    return pokemons.map((pokemon, i) => <PokemonCard pokemon={pokemon} key={uuidv4()} />) // Se envia por props estas variables
  };

  return <section className='staff'>
    {pokemons.length != 0 ?
      renderPokemons() :
      <Audio
        height="80"
        width="80"
        radius="9"
        color="green"
        ariaLabel="loading"
        wrapperStyle
        wrapperClass
      />
    }
  </section>
};

export default Staff