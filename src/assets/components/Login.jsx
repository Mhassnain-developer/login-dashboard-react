import { useState } from "react";
import Dashboard from "./Dashboard";

const Login = () => {

  const [usersDB, setUsersDB] = useState([
    { email: "admin@example.com", password: "123456" },
    { email: "admin@example.com", password: "12" }
  ]);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    const userExists = usersDB.some(
      (u) => u.email === email && u.password === password
    );

    if (userExists) {
      setIsLoggedIn(true);
    } else {
 
      setUsersDB([...usersDB, { email, password }]);
      setIsLoggedIn(true);
    }
  };

  if (isLoggedIn) {
    return <Dashboard users={usersDB} />;
  }

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-xl shadow-lg w-80"
      >
        <h2 className="text-xl font-bold mb-4 text-center">Login</h2>

        <label className="block mb-2 font-medium">Email</label>
        <input
          type="email"
          className="w-full border p-2 rounded mb-4"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          required
        />

        <label className="block mb-2 font-medium">Password</label>
        <input
          type="password"
          className="w-full border p-2 rounded mb-4"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter your password"
          required
        />

        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
        >
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;
