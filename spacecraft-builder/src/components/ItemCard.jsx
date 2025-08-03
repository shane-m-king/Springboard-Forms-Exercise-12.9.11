import './ItemCard.css'
import ItemAction from './ItemAction'

function ItemCard({name, qty, purpose, id}) {

  return (
    <div className="item-card">
        <div id="item-name">
          <h3>{name}</h3>
        </div>
        <div id="item-quantity">QUANTITY: {qty}</div>
        <div id="item-purpose">PURPOSE: <div id="item-purpose-2">{purpose}</div></div>
        <ItemAction id={id}/>
    </div>
  )
}

export default ItemCard