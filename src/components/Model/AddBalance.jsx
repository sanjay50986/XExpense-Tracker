import React from 'react'
import './AddBalance.css'

const AddBalance = ({ showModel, closeModel, saveBalance }) => {
  console.log(showModel)

  if (!showModel) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const amount = e.target.querySelector('input').value;
    if (amount) {
      saveBalance(amount);
    }
  }

  return (
    <div className='modal-overlay'>
      <div>
        <div className="modal-content">
          <h2>Add Balance</h2>
          <form onSubmit={handleSubmit}>
            <input className='modal-input' type="number" placeholder='Income Amount' />
            <button className='modal-button' type="submit">Add Balance</button>
            <button className='modal-close' onClick={closeModel}>Cancel</button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default AddBalance