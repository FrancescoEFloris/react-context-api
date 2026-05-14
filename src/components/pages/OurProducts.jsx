import { useState, useEffect, useContext } from 'react';
import { Link } from "react-router-dom";
import ThisProduct from './ThisProduct';
import { BudgetContext } from "../../contexts/BudgetContext"

function OurProducts() {
    const [products, setProducts] = useState([]);
    const { budgetMode } = useContext(BudgetContext);

    useEffect(() => {
        fetch("https://fakestoreapi.com/products")
            .then(response => response.json())
            .then(json => {
                setProducts(json);
            })
    }, []);

    const filteredProducts = budgetMode 
        ? products.filter(product => product.price <= 30) 
        : products;

    return (
        <div className='container prod-wrapper'>
            {budgetMode && (
                <div> Solo prodotti sotto i 30$ </div>
            )}
            <div className="row row-cols-1">
                {filteredProducts.map(product => (
                    <div key={product.id} className='col prod-card'>
                        <Link  to={`/product/${product.id}`} element={<ThisProduct />} >
                            <img src={product.image} alt={product.title} className='prod-img' />
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default OurProducts;