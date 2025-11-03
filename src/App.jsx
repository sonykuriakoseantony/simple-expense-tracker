import { useState } from 'react'
import AddExpense from './components/AddExpense'
import TotalExpense from './components/TotalExpense'
import ExpenseList from './components/ExpenseList'

function App() {
  const [expenses, setExpenses] = useState([]);

  const handleAddExpense = (expense) => {
    setExpenses((prev) => [...prev, expense]);

    console.log(expenses);
    
  }

   const handleDeleteExpense = (id) => {
    setExpenses((prev) => prev.filter((expense) => expense.id !== id));
  };

  return (
    <>
      <div className='container'>

        <div className='border rounded mx-auto p-5' style={{ maxWidth: '650px' }}>
          <h1>Expense Tracker</h1>
          <p>Track and manage your daily expenses</p>

          <AddExpense onAddExpense={handleAddExpense}/>
          <TotalExpense expenseData={expenses}/>
          <ExpenseList expenseList={expenses} onDeleteExpense={handleDeleteExpense}/>
        </div>

      </div>
    </>
  )
}

export default App
