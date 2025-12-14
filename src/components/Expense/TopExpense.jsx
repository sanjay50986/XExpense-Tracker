import React from 'react'
import './TopExpense.css'
import BarChartCom from '../Charts/BarChartCom'

const TopExpense = ({ expenses }) => {

    const processData = (data) => {
        if (!data) return [];
        const categories = ['food', 'entertainment', 'travel'];
        const result = categories.map(cat => {
            const value = data.filter(d => d.category === cat).reduce((acc, curr) => acc + Number(curr.price), 0);
            return {
                name: cat.charAt(0).toUpperCase() + cat.slice(1),
                value: value
            }
        });
        return result.sort((a, b) => b.value - a.value);
    }

    const chartData = expenses ? processData(expenses) : [];

    return (
        <div className="top-expense">
            <h2>Top Expenses</h2>
            <div className='expense-box'>
                <BarChartCom data={chartData} />
            </div>
        </div>
    )
}

export default TopExpense