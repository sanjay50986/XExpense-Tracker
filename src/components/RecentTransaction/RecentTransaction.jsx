import React from 'react'
import './RecentTransaction.css'
import { MdEdit } from "react-icons/md";
import { RxCrossCircled } from "react-icons/rx";



const RecentTransaction = ({ transactions, handleDelete, handleEdit }) => {
  return (
    <div className="recent-transaction">
      <h2>Recent Transactions</h2>
      <div className='recent-box'>
        {transactions && transactions.length > 0 ? (
          transactions.map((transaction) => (
            <div className='transction-data' key={transaction.id}>
              <div className='transction-name'>
                <h6>{transaction.title}</h6>
                <p>{transaction.date}</p>
              </div>

              <div className='transction-price'>
                <span>₹{transaction.price} </span>
                <div className='transction-button'>
                  <button className='delete-button' type='button' onClick={() => handleDelete(transaction.id)}>
                    <RxCrossCircled color='white' size={20} />
                  </button>
                  <button className='edit-button' type='button' onClick={() => handleEdit(transaction)}>
                    <MdEdit color='white' size={20} />
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className='no-transactions'>No transactions loaded</div>
        )}
      </div>
    </div>
  )
}

export default RecentTransaction