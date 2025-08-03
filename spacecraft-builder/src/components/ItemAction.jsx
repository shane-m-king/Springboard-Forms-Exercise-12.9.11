import './ItemAction.css'
import { useContext } from 'react'
import invContext from '../context/invContext'


function ItemAction({id}) {

  const {setInv} = useContext(invContext);

  const deleteItem = (idToDelete) => {
    setInv(data => data.filter(item => item.id !== idToDelete));
  }
  return (
    <>
      <button className="delete-button" onClick={() => deleteItem(id)}>Delete</button>
    </>
  )
}

export default ItemAction