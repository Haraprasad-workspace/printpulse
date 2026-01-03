export default function QueueList({ orders, onSelect }) {
  return (
    <div>
      <h3 className="font-bold mb-2">Queue</h3>

      {/* Empty state */}
      {(!orders || orders.length === 0) && (
        <p className="text-gray-500">
          No orders in queue
        </p>
      )}

      {/* Queue items */}
      {orders?.map((order) => (
        <div
          key={order._id}
          onClick={() => onSelect(order)}
          className={`p-2 border mb-2 cursor-pointer hover:bg-gray-100 ${
            order.status === "DONE"
              ? "opacity-60"
              : ""
          }`}
        >
          <div className="flex justify-between items-center">
            <p className="font-semibold">
              Queue #{order.queueNo}
            </p>

            <span
              className={`text-xs px-2 py-1 rounded ${
                order.status === "DONE"
                  ? "bg-green-200 text-green-800"
                  : "bg-yellow-200 text-yellow-800"
              }`}
            >
              {order.status}
            </span>
          </div>

          <p className="text-sm text-gray-500">
            CID: {order.cid}
          </p>
        </div>
      ))}
    </div>
  );
}
