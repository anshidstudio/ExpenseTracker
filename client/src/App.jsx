
import { useState, useEffect } from "react";

import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";

const API = "http://localhost:9000/expenses";

function App() {

    const [expenses, setExpenses] = useState([]);
    const [loading, setLoading] = useState(true);

    // GET - Fetch Expenses
    const fetchExpenses = async () => {
        try {
            const res = await fetch(API);

            if (!res.ok) {
                throw new Error("Failed to fetch expenses");
            }

            const data = await res.json();
            setExpenses(data);

        } catch (error) {
            console.log(error);
            alert(error.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchExpenses();
    }, []);

    // POST - Add Expense
    const addExpense = async (expense) => {
        try {
            const res = await fetch(API, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(expense)
            });

            const data = await res.json();

            if (!res.ok) {
                alert(data.message);
                return false;
            }

            await fetchExpenses();
            return true;

        } catch (error) {
            console.log(error);
            alert("Server connection failed");
            return false;
        }
    };

    // DELETE - Delete Expense
    const deleteExpense = async (id) => {
    try {
        const res = await fetch(`${API}/${id}`, {
            method: "DELETE"
        });

        const data = await res.json();

        if (!res.ok) {
            alert(data.message);
            return;
        }

        alert(data.message);

        await fetchExpenses();

    } catch (error) {
        console.log(error);
        alert("Server connection failed");
    }
};

    // Total Expense
    const totalExpense = expenses.reduce(
        (total, item) => total + Number(item.amount),
        0
    );

    return (

        <div className="min-h-screen bg-gray-100 py-10 px-4">

            <div className="max-w-5xl mx-auto">

                <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">
                    Expense Tracker
                </h1>

                {/* Total Expense */}

                <div className="bg-blue-600 text-white p-8 rounded-xl text-center mb-8 shadow-lg">

                    <h2 className="text-lg font-medium">
                        Total Expenses
                    </h2>

                    <h1 className="text-4xl font-bold my-3">
                        ₹{totalExpense.toFixed(2)}
                    </h1>

                    <p className="text-blue-100">
                        {expenses.length} Expenses
                    </p>

                </div>

                {/* Add Expense */}

                <div className="mb-8">
                    <ExpenseForm addExpense={addExpense} />
                </div>

                {/* Expense List */}

                {loading ? (
                    <p className="text-center text-gray-500">
                        Loading expenses...
                    </p>
                ) : (
                    <ExpenseList
                        expenses={expenses}
                        deleteExpense={deleteExpense}
                    />
                )}

            </div>

        </div>
    );
}

export default App;
