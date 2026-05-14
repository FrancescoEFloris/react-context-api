import { createContext, useState } from "react";

const BudgetContext = createContext(null);

function BudgetProv({ children }) {
    const [budgetMode, setBudgetMode] = useState(false);

    return (
        <BudgetContext value={{ budgetMode, setBudgetMode }}>
            {children}
        </BudgetContext>
    );
}

export {
    BudgetProv,
    BudgetContext
};