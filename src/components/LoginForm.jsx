import { useForm } from '../hooks/useForm';
import { useAuth } from '../context/AuthContext';

export default function LoginForm() {
  const [form, handleChange] = useForm({ username: '', role: 'student' });
  const { login } = useAuth();

  const handleSubmit = (e) => {
    e.preventDefault();
    login(form.username, form.role);
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 bg-white rounded shadow dark:bg-gray-800">
      <h2 className="text-xl font-bold mb-4">Login</h2>
      <input
        type="text"
        name="username"
        placeholder="Enter username"
        value={form.username}
        onChange={handleChange}
        className="p-2 mb-3 w-full border rounded dark:bg-gray-700 dark:text-white"
        required
      />
      <select
        name="role"
        value={form.role}
        onChange={handleChange}
        className="p-2 mb-3 w-full border rounded dark:bg-gray-700 dark:text-white"
      >
        <option value="student">Student</option>
        <option value="teacher">Teacher</option>
      </select>
      <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded w-full">
        Login
      </button>
    </form>
  );
}
