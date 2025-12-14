
import React from 'react'
import './AddExpense.css'

const AddExpense = ({ showModel, closeModel, saveExpense, editData }) => {

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const expense = {
      title: formData.get('title'),
      price: formData.get('price'),
      category: formData.get('category'),
      date: formData.get('date'),
      id: editData ? editData.id : Date.now()
    };
    saveExpense(expense);
  }

  if (!showModel) return null;

  return (
    <div className='modal-overlay'>
      <div className='modal-content'>
        <h2>{editData ? "Edit Expenses" : "Add Expenses"}</h2>
        <form className='form-container' onSubmit={handleSubmit}>
          <div className='input-row'>
            <input type="text" placeholder='Title' name="title" className='input-field' required defaultValue={editData?.title || ""} />
            <input type="number" placeholder='Price' name="price" className='input-field' required defaultValue={editData?.price || ""} />
          </div>

          <div className='input-row'>
            <select className='input-field' defaultValue={editData?.category || ""} name="category" required>
              <option value="" disabled hidden>Select Category</option>
              <option value="food">Food</option>
              <option value="entertainment">Entertainment</option>
              <option value="travel">Travel</option>
            </select>
            <input type="date" className='input-field' name="date" required defaultValue={editData?.date || ""} />
          </div>

          <div className='button-row'>
            <button className='add-btn' type="submit">{editData ? "Edit Expense" : "Add Expense"}</button>
            <button onClick={closeModel} className='cancel-btn' type="button">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AddExpense