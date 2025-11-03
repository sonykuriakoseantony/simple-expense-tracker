import React, { useState } from 'react'

function AddExpense({onAddExpense}) {
    const [name, setName] = useState("")
    const [amount, setAmount] = useState("")

    function addExpense(e) {
        e.preventDefault()

        if (!name.trim() || !amount.trim()) {
            alert("Please fill in all fields")
            return
        }

        const numAmount = Number.parseFloat(amount)
        if (isNaN(numAmount) || numAmount <= 0) {
            alert("Please enter a valid amount")
            return
        }

        const newExpense = {
            id: Date.now().toString(),
            name: name.trim(),
            amount: parseFloat(amount),
        };

        onAddExpense(newExpense);
        setName("")
        setAmount("")

        console.log(newExpense);

    }
    return (
        <div className='mt-5'>
            <h4>Add New Expense</h4>
            <form action="">
                <div className='fields-set mb-2'>
                    <label htmlFor="expenseName">Expense Name</label>
                    <input id='expenseName' type="text" name='name' className='form-control mt-1' placeholder='e.g., Groceries, Gas, Utilities' value={name}
                        onChange={(e) => setName(e.target.value)} />
                </div>
                <div className='fields-set mb-2'>
                    <label htmlFor="expenseAmount">Amount (₹)</label>
                    <input id='expenseAmount' type="number" name='amount' className='form-control mt-1' placeholder='0.00' value={amount}
                        onChange={(e) => setAmount(e.target.value)} />
                </div>
                <div className='fields-set mb-2 w-100'>
                    <button className='btn btn-dark w-100 rounded-lg' onClick={(e) => addExpense(e)}>+ Add Expense</button>
                </div>
            </form>
        </div>
    )
}

export default AddExpense