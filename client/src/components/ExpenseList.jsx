
const ExpenseList = ({ expenses, deleteExpense }) => {

    return (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">

            <h2 className="text-xl font-bold text-gray-800 mb-5">
                Expense History
            </h2>

            <div className="overflow-x-auto">

                <table className="w-full text-left">

                    <thead>
                        <tr className="bg-gray-100 text-gray-600">
                            <th className="p-3">Title</th>
                            <th className="p-3">Amount</th>
                            <th className="p-3">Category</th>
                            <th className="p-3">Action</th>
                        </tr>
                    </thead>

                    <tbody>

                        {expenses.map((item) => (

                            <tr
                                key={item._id}
                                className="border-b border-gray-100 hover:bg-gray-50"
                            >

                                <td className="p-3 font-medium text-gray-800">
                                    {item.title}
                                </td>

                                <td className="p-3 font-semibold text-gray-700">
                                    ₹{Number(item.amount).toFixed(2)}
                                </td>

                                <td className="p-3">
                                    <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
                                        {item.category}
                                    </span>
                                </td>

                                <td className="p-3">
                                    <button
                                        onClick={() => deleteExpense(item._id)}
                                        className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm"
                                    >
                                        Delete
                                    </button>
                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>

            {expenses.length === 0 && (
                <p className="text-center text-gray-500 py-6">
                    No expenses found.
                </p>
            )}

        </div>
    );
};

export default ExpenseList;
