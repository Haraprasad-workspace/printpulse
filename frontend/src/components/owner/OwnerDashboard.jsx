import { useEffect, useState } from "react";
import { getShops } from "../../api/shop.api";
import { getOrdersByShop } from "../../api/order.api";
import OrderDetails from "./OrderDetails";
import AnalyticsDashboard from "./AnalyticsDashboard";
import CreateShop from "./CreateShop";
import QueueList from "./QueueList";

export default function OwnerDashboard() {
  const [shops, setShops] = useState([]);
  const [selectedShop, setSelectedShop] = useState(null);
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [activeTab, setActiveTab] = useState("QUEUE"); // 🔥 QUEUE | ANALYTICS

  // Auto refresh queue every 5 seconds
useEffect(() => {
  if (activeTab !== "QUEUE" || !selectedShop) return;

  const interval = setInterval(async () => {
    const res = await getOrdersByShop(selectedShop._id);
    setOrders(res.data);
  }, 5000); // 5 seconds

  return () => clearInterval(interval);
}, [activeTab, selectedShop]);

  // Load shops on mount
  useEffect(() => {
    let isMounted = true;

    const loadShops = async () => {
      const res = await getShops();
      if (isMounted) {
        setShops(res.data);
      }
    };

    loadShops();

    return () => {
      isMounted = false;
    };
  }, []);

  // Load orders for selected shop
  const loadOrders = async (shop) => {
    setSelectedShop(shop);
    setSelectedOrder(null);

    const res = await getOrdersByShop(shop._id);
    setOrders(res.data);
  };

  // Refresh queue after DONE
  const refreshOrders = async () => {
    if (!selectedShop) return;

    const res = await getOrdersByShop(selectedShop._id);
    setOrders(res.data);
    setSelectedOrder(null);
  };

  // Reload shops after creating new shop
  const reloadShops = async () => {
    const res = await getShops();
    setShops(res.data);
  };

  return (
    <div className="space-y-6">
      {/* Create Shop */}
      <CreateShop onCreated={reloadShops} />

      {/* Owner Navigation */}
      <div className="flex gap-4">
        <button
          onClick={() => setActiveTab("QUEUE")}
          className={`px-4 py-2 rounded ${
            activeTab === "QUEUE"
              ? "bg-blue-600 text-white"
              : "bg-gray-200"
          }`}
        >
          Queue
        </button>

        <button
          onClick={() => setActiveTab("ANALYTICS")}
          className={`px-4 py-2 rounded ${
            activeTab === "ANALYTICS"
              ? "bg-blue-600 text-white"
              : "bg-gray-200"
          }`}
        >
          Analytics
        </button>
      </div>

      {/* QUEUE SECTION */}
      {activeTab === "QUEUE" && (
        <div className="grid grid-cols-3 gap-6">
          {/* Shops */}
          <div>
            <h3 className="font-bold mb-2">Shops</h3>
            {shops.map((shop) => (
              <div
                key={shop._id}
                onClick={() => loadOrders(shop)}
                className={`p-2 border mb-2 cursor-pointer hover:bg-gray-200 ${
                  selectedShop?._id === shop._id ? "bg-gray-200" : ""
                }`}
              >
                {shop.name}
              </div>
            ))}
          </div>

          {/* Queue */}
          <QueueList
            orders={orders}
            onSelect={setSelectedOrder}
          />

          {/* Order details */}
          <OrderDetails
            order={selectedOrder}
            onDone={refreshOrders}
          />
        </div>
      )}

      {/* ANALYTICS SECTION */}
      {activeTab === "ANALYTICS" && selectedShop && (
        <AnalyticsDashboard shopId={selectedShop._id} />
      )}

      {activeTab === "ANALYTICS" && !selectedShop && (
        <p className="text-gray-500">
          Please select a shop to view analytics.
        </p>
      )}
    </div>
  );
}
