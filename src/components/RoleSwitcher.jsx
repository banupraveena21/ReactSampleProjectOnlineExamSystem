import { useAuth } from '../context/AuthContext';

export default function RoleSwitcher() {
  const { user, logout } = useAuth();

  return (
    <div className="flex justify-between items-center mb-6">
      <p className="text-lg">Logged in as: <strong>{user.role}</strong> ({user.name})</p>
      <button onClick={logout} className="text-red-500 underline">Logout</button>
    </div>
  );
}
