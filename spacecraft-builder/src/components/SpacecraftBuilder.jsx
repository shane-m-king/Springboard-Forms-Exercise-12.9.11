import './SpacecraftBuilder.css'
import InventoryDisplay from './InventoryDisplay'
import ItemForm from './ItemForm'
import { useState } from 'react'
import invContext from '../context/invContext'

function SpacecraftBuilder() {

  const [inv, setInv] = useState([]);
  
  return (
    <>
      <invContext.Provider value={{inv, setInv}}>
        <h1>SPACECRAFT BUILDER</h1>
        <h2 id="add-item-header">Add an Item to the Inventory</h2>
        <ItemForm setInv={setInv}/>
        <h2 id="inventory-header">Inventory</h2>
        <InventoryDisplay inv={inv}/>
      </invContext.Provider>  
    </>
  )
}

export default SpacecraftBuilder