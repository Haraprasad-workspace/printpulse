import OwnerDashboard from "../components/owner/OwnerDashboard";
import { useAuth } from "../context/useAuth";
import api from "../api/axios";

export default function Dashboard() {
  const { user, logout } = useAuth();

  const becomeOwner = async () => {
    try {
      await api.patch("/users/upgrade-owner");
      alert("You are now a shop owner. Please login again.");
      logout();
    } catch (err) {
        console.log(err);
      alert("Upgrade failed");
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between mb-4">
        <h2 className="text-xl font-bold">Dashboard</h2>
        <button
          onClick={logout}
          className="bg-red-500 text-white px-3 py-1 rounded"
        >
          Logout
        </button>
      </div>

      {user.role === "USER" && (
        <div className="bg-white p-6 rounded shadow">
          <p className="mb-4">
            You are currently using PrintPulse as a customer.
          </p>
          <button
            onClick={becomeOwner}
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            Become a Shop Owner
          </button>
        </div>
      )}

      {user.role === "OWNER" && <OwnerDashboard />}
    </div>
  );
}
