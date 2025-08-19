const Dashboard = ({ users }) => {
  return (
    <div className="flex justify-center items-center h-screen bg-green-100">
      <div className="bg-white p-6 rounded-xl shadow-lg w-[450px] text-center">
        <h2 className="text-2xl font-bold mb-4">Dashboard</h2>
        <p className="mb-4 text-gray-600">All registered users:</p>
        <ul className="text-left space-y-2">
          {users.map((u, i) => (
            <li
              key={i}
              className="p-2 border rounded bg-gray-50 flex justify-between"
            >
              <span>{u.email}</span>
              <span className="text-gray-500">{u.password}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Dashboard;
