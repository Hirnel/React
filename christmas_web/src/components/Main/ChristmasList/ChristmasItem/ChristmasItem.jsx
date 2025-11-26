import React from "react";
import './ChristmasItem.css'

const ChristmasItem = ({data, remove}) => {  // data y remove vienen de cristmas list
  const {title, description, price, img_url} = data
  return <article>
  <h3>Titulo:{title}</h3>
  <p>Descripción:{description}</p>
  <p>Precio: {price}</p>
  <img src={img_url} alt={title} className="picture_item"/>
  <button onClick={remove}>Borrar</button>
</article>;
};

export default ChristmasItem;
