import { Outlet, Link } from "react-router-dom";
import { useContext } from "react";
import Footer from "../components/struts/Footer.jsx";
import { BudgetContext } from "../contexts/BudgetContext.jsx";

function BaseLayout() {
    const { budgetMode, setBudgetMode } = useContext(BudgetContext);
    
    return (
        <>
            <header className="headerWrap">
                <h1>Header</h1>
            </header>
            <nav className='nav' >
                <Link className='navItem' to="/" > Homepage </Link>
                <Link className='navItem' to="/ourproducts" > Our products </Link>
                <Link className='navItem' to="/aboutus" > About us </Link>
                <button onClick={() => setBudgetMode(!budgetMode)}>Budget Mode</button>
            </nav>

            <Outlet />

            <Footer />
        </>
    );
}

export default BaseLayout;