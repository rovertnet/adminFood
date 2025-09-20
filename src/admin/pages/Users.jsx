import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import Modal from "../components/Modal";
import { fetchUsers, addUser } from "../../services/authService";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // React Hook Form
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  // Charger les utilisateurs
  useEffect(() => {
    const loadUsers = async () => {
      try {
        const data = await fetchUsers();
        setUsers(data);
      } catch (err) {
        toast.error("Erreur lors du chargement des utilisateurs");
      }
    };
    loadUsers();
  }, []);

  // Ajouter un utilisateur
  const onSubmit = async (data) => {
    try {
      const newUser = await addUser(data);
      setUsers([...users, newUser]);
      toast.success("Utilisateur ajouté avec succès 🎉");
      reset(); // reset les champs du formulaire
      setIsModalOpen(false);
    } catch (err) {
      toast.error(err.message || "Erreur lors de l'ajout");
    }
  };

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6">Utilisateurs</h2>

      <button
        onClick={() => setIsModalOpen(true)}
        className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded mb-4"
      >
        Ajouter un utilisateur
      </button>

      <div className="overflow-auto bg-gray-800 rounded-lg shadow">
        <table className="min-w-full divide-y divide-gray-700 text-white">
          <thead>
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold">ID</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Nom</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">
                Email
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold">
                Rôle
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-700">
            {users.map((user) => (
              <tr key={user.id}>
                <td className="px-6 py-4">{user.id}</td>
                <td className="px-6 py-4">{user.nom}</td>
                <td className="px-6 py-4">{user.email}</td>
                <td className="px-6 py-4">{user.role}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Ajouter un utilisateur"
      >
        <form onSubmit={handleSubmit(onSubmit)}>
          <input
            type="text"
            placeholder="Nom"
            className="w-full p-2 rounded bg-gray-700 text-white mb-2"
            {...register("nom", { required: "Le nom est requis" })}
          />
          {errors.nom && (
            <p className="text-red-500 text-sm">{errors.nom.message}</p>
          )}

          <input
            type="email"
            placeholder="Email"
            className="w-full p-2 rounded bg-gray-700 text-white mb-2"
            {...register("email", {
              required: "L'email est requis",
              pattern: {
                value: /^[^@ ]+@[^@ ]+\.[^@ .]{2,}$/,
                message: "Email invalide",
              },
            })}
          />
          {errors.email && (
            <p className="text-red-500 text-sm">{errors.email.message}</p>
          )}

          <select
            className="w-full p-2 rounded bg-gray-700 text-white mb-2"
            {...register("role", { required: "Le rôle est requis" })}
          >
            <option value="">Sélectionner un rôle</option>
            <option value="ADMIN">Admin</option>
            <option value="STAFF">Staff</option>
            <option value="CLIENT">Client</option>
          </select>
          {errors.role && (
            <p className="text-red-500 text-sm">{errors.role.message}</p>
          )}

          <input
            type="password"
            placeholder="Mot de passe"
            className="w-full p-2 rounded bg-gray-700 text-white mb-2"
            {...register("motDePasse", {
              required: "Le mot de passe est requis",
              minLength: { value: 6, message: "Minimum 6 caractères" },
            })}
          />
          {errors.motDePasse && (
            <p className="text-red-500 text-sm">{errors.motDePasse.message}</p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-green-500 hover:bg-green-600 px-4 py-2 rounded mt-2 disabled:opacity-50"
          >
            {isSubmitting ? "Ajout en cours..." : "Ajouter"}
          </button>
        </form>
      </Modal>
    </div>
  );
}
