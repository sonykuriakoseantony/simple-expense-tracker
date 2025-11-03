import React from 'react'

function TotalExpense({expenseData}) {
  const total = expenseData.reduce((sum, expense) => sum + expense.amount, 0);
  
  return (
    <div className='p-4 bg-light border rounded my-4'>
        <h6 style={{color : 'gray'}}>Total Expenses</h6>
        <p className='fw-bold' style={{fontSize : '70px'}}>
          <span>₹{total.toFixed(2)}</span>
        </p>
    </div>
  )
}

export default TotalExpense