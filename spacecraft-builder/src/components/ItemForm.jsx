import './ItemForm.css'
import { useState } from 'react'
import { useContext } from 'react'
import invContext from '../context/invContext'
import {v4 as uuid} from "uuid"

function ItemForm() {
  const INITIAL_DATA = {
    name: "",
    qty: "",
    purpose: "",
    id: ""
  }
  const [invalidFields, setInvalidFields] = useState({
    name: false,
    qty: false,
    purpose: false,
    checked: false
  });  
  const [formData, setFormData] = useState(INITIAL_DATA);
  const [checked, setChecked] = useState(false);
  const { inv, setInv } = useContext(invContext);
  
  const handleChange = (e) => {
    const {name, value} = e.target;
    setFormData(data => ({...data, [name]: value})
  )}

  const handleSubmit = (e) => {
    e.preventDefault();

    const newInvalids = {
      name: !formData.name,
      qty: !formData.qty,
      purpose: !formData.purpose,
      checked: !checked
    };

    setInvalidFields(newInvalids);

    if (Object.values(newInvalids).some(Boolean)) return;

    setInv(data => [...data, {
      name: formData.name,
      qty: formData.qty,
      purpose: formData.purpose,
      id: uuid()
    }]);

    setFormData(INITIAL_DATA);
    setChecked(false);
    setInvalidFields({ name: false, qty: false, purpose: false, checked: false });
  };

  return (
    <form onSubmit={handleSubmit}>
      <div id="form-container">
        <label>Name:</label>
        <div>
          <input 
            id="name"
            className={invalidFields.name ? "input-error" : ""}
            type="text"
            name="name"
            placeholder="Name"
            value={formData.name}
            autoComplete='off'
            onChange={handleChange}/>
        </div>
        <label>Quantity:</label>
        <div>
          <input
            id="qty"
            className={invalidFields.qty ? "input-error" : ""}
            type="text"
            name="qty"
            placeholder="Quantity"
            value={formData.qty}
            autoComplete='off'
            onChange={handleChange}/>
        </div>
        <label>Purpose:</label>
        <div>  
          <textarea
            id="purpose"
            className={invalidFields.purpose ? "input-error" : ""}
            type="text"
            name="purpose"
            placeholder="Purpose"
            value={formData.purpose}
            autoComplete='off'
            onChange={handleChange}/>
        </div>
        <div>
          <span id="inventory-text">Confirm Inventory Input</span>
          <input 
            className={`checkbox ${invalidFields.checked ? 'checkbox-error' : ''}`}
            type="checkbox"
            checked={checked}
            onChange={(e) => setChecked(e.target.checked)}/>
          <button type="submit">Add Item</button>
        </div>
      </div>  
    </form>
  )
}

export default ItemForm