import { useState } from "react";
import Modal from "../components/Modal";

const initialTeams = [
  { id: 1, name: "Equipe A", members: 5 },
  { id: 2, name: "Equipe B", members: 3 },
];

export default function Teams() {
  const [teams, setTeams] = useState(initialTeams);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newTeam, setNewTeam] = useState({ name: "", members: "" });

  const handleAdd = () => {
    if (!newTeam.name || !newTeam.members) return;
    setTeams([
      ...teams,
      {
        id: teams.length + 1,
        name: newTeam.name,
        members: parseInt(newTeam.members),
      },
    ]);
    setNewTeam({ name: "", members: "" });
    setIsModalOpen(false);
  };

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6">Équipes</h2>

      <button
        onClick={() => setIsModalOpen(true)}
        className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded mb-4"
      >
        Ajouter une équipe
      </button>

      <div className="overflow-auto bg-gray-800 rounded-lg shadow">
        <table className="min-w-full divide-y divide-gray-700 text-white">
          <thead>
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold">ID</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Nom</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">
                Membres
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-700">
            {teams.map((team) => (
              <tr key={team.id}>
                <td className="px-6 py-4">{team.id}</td>
                <td className="px-6 py-4">{team.name}</td>
                <td className="px-6 py-4">{team.members}</td>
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
        title="Ajouter une équipe"
      >
        <input
          type="text"
          placeholder="Nom de l'équipe"
          className="w-full p-2 rounded bg-gray-700 text-white mb-2"
          value={newTeam.name}
          onChange={(e) => setNewTeam({ ...newTeam, name: e.target.value })}
        />
        <input
          type="number"
          placeholder="Nombre de membres"
          className="w-full p-2 rounded bg-gray-700 text-white mb-4"
          value={newTeam.members}
          onChange={(e) => setNewTeam({ ...newTeam, members: e.target.value })}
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
