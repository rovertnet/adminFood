import { useState } from "react";
import Modal from "../components/Modal";

const initialOrders = [
  { id: 1, customer: "Alice", total: 15.5, status: "Livrée" },
  { id: 2, customer: "Bob", total: 23.99, status: "En cours" },
  { id: 3, customer: "Charlie", total: 9.5, status: "Annulée" },
];

export default function Orders() {
  const [orders, setOrders] = useState(initialOrders);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newOrder, setNewOrder] = useState({
    customer: "",
    total: "",
    status: "",
  });

  const handleAdd = () => {
    if (!newOrder.customer || !newOrder.total || !newOrder.status) return;
    setOrders([
      ...orders,
      {
        id: orders.length + 1,
        customer: newOrder.customer,
        total: parseFloat(newOrder.total),
        status: newOrder.status,
      },
    ]);
    setNewOrder({ customer: "", total: "", status: "" });
    setIsModalOpen(false);
  };

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6">Commandes</h2>

      <button
        onClick={() => setIsModalOpen(true)}
        className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded mb-4"
      >
        Ajouter une commande
      </button>

      <div className="overflow-auto bg-gray-800 rounded-lg shadow">
        <table className="min-w-full divide-y divide-gray-700 text-white">
          <thead>
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold">ID</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">
                Client
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold">
                Total
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold">
                Statut
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-700">
            {orders.map((order) => (
              <tr key={order.id}>
                <td className="px-6 py-4">{order.id}</td>
                <td className="px-6 py-4">{order.customer}</td>
                <td className="px-6 py-4">${order.total.toFixed(2)}</td>
                <td className="px-6 py-4">{order.status}</td>
                <td className="px-6 py-4 flex gap-2">
                  <button className="bg-blue-500 hover:bg-blue-600 px-2 py-1 rounded text-sm">
                    Modifier
                  </button>
                  <button className="bg-red-500 hover:bg-red-600 px-2 py-1 rounded text-sm">
                    Supprimer
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Ajouter une commande"
      >
        <input
          type="text"
          placeholder="Nom du client"
          className="w-full p-2 rounded bg-gray-700 text-white mb-2"
          value={newOrder.customer}
          onChange={(e) =>
            setNewOrder({ ...newOrder, customer: e.target.value })
          }
        />
        <input
          type="number"
          placeholder="Total"
          className="w-full p-2 rounded bg-gray-700 text-white mb-2"
          value={newOrder.total}
          onChange={(e) => setNewOrder({ ...newOrder, total: e.target.value })}
        />
        <input
          type="text"
          placeholder="Statut"
          className="w-full p-2 rounded bg-gray-700 text-white mb-4"
          value={newOrder.status}
          onChange={(e) => setNewOrder({ ...newOrder, status: e.target.value })}
        />
        <button
          onClick={handleAdd}
          className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded"
        >
          Ajouter
        </button>
      </Modal>
    </div>
  );
}
