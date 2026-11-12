import {type Expense} from '../types'
import {formatAmount} from '../format'

interface ExpenseItemProps {
    expense: Expense
    onDelete: (id: string) => void
}

function ExpenseItem({expense, onDelete}: ExpenseItemProps) {
    return (
        <li>
            {formatAmount(expense.amount)}
            <button type="button" onClick={() => onDelete(expense.id)}>
            Delete
            </button>
       </li>
    )
}

export default ExpenseItem