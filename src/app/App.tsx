import UsersPage from "../pages/UsersPage";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <header className="mb-6 bg-white p-4 shadow-sm">
          <h1 className="text-lg font-semibold text-gray-900">User Management System</h1>
        </header>
        <UsersPage />
      </div>
    </div>
  );
}
