
import { useState } from "react";

const ExpenseForm = ({ addExpense }) => {

    const [title, setTitle] = useState("");
    const [amount, setAmount] = useState("");
    const [category, setCategory] = useState("Food");

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!title.trim() || !amount || !category) {
            alert("All fields are required");
            return;
        }

        if (!Number.isFinite(Number(amount)) || Number(amount) <= 0) {
            alert("Amount must be greater than zero");
            return;
        }

        const success = await addExpense({
            title: title.trim(),
            amount: Number(amount),
            category
        });

        if (success) {
            setTitle("");
            setAmount("");
            setCategory("Food");
        }
    };

    return (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">

            <h2 className="text-xl font-bold text-gray-800 mb-5">
                Add Expense
            </h2>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">

                <input
                    type="text"
                    placeholder="Expense Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                />

                <input
                    type="number"
                    placeholder="Amount"
                    min="0.01"
                    step="any"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                />

                <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                >
                    <option value="Food">Food</option>
                    <option value="Travel">Travel</option>
                    <option value="Shopping">Shopping</option>
                    <option value="Others">Others</option>
                </select>

                <button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition"
                >
                    + Add Expense
                </button>

            </form>

        </div>
    );
};

export default ExpenseForm;
