import React from 'react'

function ExpenseList({expenseList, onDeleteExpense }) {

  if (expenseList.length == 0) {
    return <p>No expenses added yet.</p>;
  }
  else{
    console.log(expenseList.length);
    
  }
  return (
    <div>
      <h4 className='mb-3'>Expenses ({expenseList.length})</h4>
      {
        expenseList.map((exp) => (
          <div key={exp.id} className='d-flex justify-content-between align-items-center p-3 bg-light border rounded mb-2'>
        <div>
          <p className='m-0 fw-bold' style={{fontSize : '18px'}}>{exp.name}</p>
          <p className='m-0'><i className="fa-solid fa-indian-rupee-sign"></i><span>{exp.amount}</span></p>
        </div>
        <div>
         <button className='btn text-danger' onClick={() => onDeleteExpense(exp.id)}>Delete</button>
        </div>
      </div>
        ))
      }
    </div>
  )
}

export default ExpenseList