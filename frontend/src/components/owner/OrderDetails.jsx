import { markOrderDone } from "../../api/order.api";

export default function OrderDetails({ order, onDone }) {
  if (!order) {
    return (
      <div className="border p-4 text-gray-500">
        Select an order to see details
      </div>
    );
  }

  const handleDone = async () => {
    await markOrderDone(order._id);
    onDone(); // 🔥 refresh parent queue
  };

  return (
    <div className="border p-4 bg-white shadow rounded">
      <h3 className="text-lg font-bold mb-3">Order Details</h3>

      <p><b>CID:</b> {order.cid}</p>
      <p><b>Queue No:</b> {order.queueNo}</p>
      <p>
        <b>Status:</b>{" "}
        <span className={order.status === "DONE" ? "text-green-600" : "text-orange-600"}>
          {order.status}
        </span>
      </p>

      <h4 className="mt-4 font-semibold">Files</h4>
      {order.files.map((file, index) => (
        <div key={index} className="flex justify-between text-sm mt-2">
          <span>{file.fileType}</span>
          <a
            href={`http://127.0.0.1:5000/api/orders/${order._id}/files/${file.telegramFileId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 underline"
          >
            Download
          </a>
        </div>
      ))}

      {order.status !== "DONE" && (
        <button
          onClick={handleDone}
          className="mt-4 bg-green-600 text-white px-4 py-2 rounded"
        >
          Mark Done
        </button>
      )}
    </div>
  );
}
