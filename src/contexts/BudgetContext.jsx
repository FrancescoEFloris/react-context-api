import { createContext, useState } from "react";

const BudgetContext = createContext(null);

function BudgetContext({ children }) {
    const [budgetMode, setBudgetMode] = useState(false);

    return (
        <BudgetContext value={{ budgetMode, setBudgetMode }}>
            {children}
        </BudgetContext>
    );
}

export default BudgetContext;