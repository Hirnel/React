import React, { useState } from "react";
import { v4 as uuidv4 } from 'uuid';
import ChristmasItem from './ChristmasItem'
import data from "./data";

const ChristmasList = () => {

const [items, setItems] = useState(data)

// Estado del formulario  values es el estado y setValues es el metodo que modifica el estado
const [values, setValues] = useState({  // Values es el estado del formulario
  title: '',
  description: '',
  price: 0,
  img_url : ''
});

const handleChange = (e) => {
  setValues({
      ...values,
      [e.target.name]: e.target.value
  })
}

const handleSubmit = (e) => {
  e.preventDefault()

  // 2 maneras de acceder a los datos del formulario

  // 1. Leyendo el evento
  // const title = e.target.title.value;
  // const description = e.target.description.value;
  // const price = e.target.price.value;
  // const img_url = e.target.img_url.value;

  // const new_item = { title, description, price, img_url };
  // addItem(new_item)

  // 2. Leyendo un estado de valores actuales
  console.log(values)
  addItem(values)
}

const renderItems = () => {
  return items.map((item, i) => <ChristmasItem data={item} key={i} remove={()=>removeItem(i)}/>) // Se envia por props estas variables
}
const addItem = (new_item) => {
  setItems([...items, new_item]) // Puedo cambiar el orden en el que pinta los items cambiando el orden en esta linea, en este caso lo pinta al final
}
const removeAllItem = () => {
  setItems([]) // actualiza el estado items
}
const resetItems = () => {
  setItems(christmasProducts) // cargar con datos iniciales de nuevo
}

const removeItem = (i) => {
  const remainingItems = items.filter((item, index) => index!==i)
  setItems(remainingItems)
  alert(`Item borrado: ${items[i].title}`)
}

renderItems();
  return <div>ChristmasList 
    <form onSubmit={handleSubmit}>

<label htmlFor="name">Título</label>
<input type="text" name="title" onChange={handleChange} /> <br />

<label htmlFor="name">Description</label>
<input type="text" name="description" onChange={handleChange} /> <br />

<label htmlFor="price">Precio</label>
<input type="number" name="price" onChange={handleChange} /> <br />

<label htmlFor="url">URL imagen</label>
<input type="url" name="img_url" onChange={handleChange} /> <br />

{values.title && values.description && values.img_url && values.price > 0 ? // esta linea mira el estado de values, que cambia cuando rellenamos el formulario
<button type="submit">Crear producto</button>
: <p>No puedes pasar</p>}
</form>




<button onClick={removeAllItem}>Borrar todo</button>
<button onClick={resetItems}>Recargar todo</button>
<button onClick={()=>removeItem(0)}>Borrar primero</button>


  {renderItems()}
  </div>;

  //   <ChristmasItem data = {christmasProducts[0]}/>
  //   <ChristmasItem data = {christmasProducts[1]}/>
  //   <ChristmasItem data = {christmasProducts[2]}/>
  //   <ChristmasItem data = {christmasProducts[3]}/>

};

export default ChristmasList;
