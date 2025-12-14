import React from 'react'
import "./BalanceCard.css"

const BalanceCard = ({ cardTitle, buttonTitle, buttonBgColor, amountColor, openModel, amount }) => {
  return (
    <div className='balance-card'>
      <h2 >{cardTitle} <span style={{ color: amountColor?.color }}>₹{amount}</span></h2>
      <button onClick={openModel} style={{ background: buttonBgColor?.background }} type="button">
        {buttonTitle}
      </button>
    </div>
  )
}

export default BalanceCard