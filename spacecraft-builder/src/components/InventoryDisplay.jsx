import './InventoryDisplay.css'
import ItemCard from './ItemCard'
import { useContext } from 'react'
import invContext from '../context/invContext'

function InventoryDisplay() {
  const { inv, setInv } = useContext(invContext);

  return (
    <div className="inventory-container">
        {inv.map(data => <ItemCard key={data.id} name={data.name} qty={data.qty} purpose={data.purpose} id={data.id}/>)}
    </div>
  )
}

export default InventoryDisplay