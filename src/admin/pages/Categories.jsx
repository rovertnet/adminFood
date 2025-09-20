import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import Modal from "../components/Modal";
import {
  fetchCategories,
  addCategory,
  updateCategory,
  deleteCategory,
} from "../../services/categorieService";

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCat, setEditingCat] = useState(null);

  const { register, handleSubmit, reset } = useForm();

  // Charger les catégories
  useEffect(() => {
    const loadCategories = async () => {
      try {
        const data = await fetchCategories();
        setCategories(data);
      } catch (err) {
        toast.error("Impossible de charger les catégories");
      }
    };
    loadCategories();
  }, []);

  // Ajouter ou modifier
  const onSubmit = async (data) => {
    try {
      const payload = {
        nom: data.nom,
        ...(data.imageUrl ? { imageUrl: data.imageUrl } : {}),
      };

      console.log("Payload envoyé :", payload); // 👈 ICI

      let cat;
      if (editingCat) {
        cat = await updateCategory(editingCat.id, payload);
        setCategories(categories.map((c) => (c.id === cat.id ? cat : c)));
        toast.success("Catégorie modifiée !");
      } else {
        cat = await addCategory(payload);
        setCategories([...categories, cat]);
        toast.success("Catégorie ajoutée !");
      }

      reset();
      setEditingCat(null);
      setIsModalOpen(false);
    } catch (err) {
      console.error("Erreur API :", err); // 👈 log pour voir la réponse exacte
      toast.error("Erreur lors de l'enregistrement");
    }
  };    

  const handleDelete = async (id) => {
    if (!confirm("Voulez-vous vraiment supprimer cette catégorie ?")) return;
    try {
      await deleteCategory(id);
      setCategories(categories.filter((c) => c.id !== id));
      toast.success("Catégorie supprimée !");
    } catch {
      toast.error("Impossible de supprimer la catégorie");
    }
  };

  const handleEdit = (cat) => {
    setEditingCat(cat);
    reset({ nom: cat.nom, imageUrl: cat.imageUrl || "" });
    setIsModalOpen(true);
  };

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6">Catégories</h2>

      <button
        onClick={() => {
          reset();
          setEditingCat(null);
          setIsModalOpen(true);
        }}
        className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded mb-4"
      >
        Ajouter une catégorie
      </button>

      <div className="overflow-auto bg-gray-800 rounded-lg shadow">
        <table className="min-w-full divide-y divide-gray-700 text-white">
          <thead>
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold">ID</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Nom</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">
                Image
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-700">
            {categories.map((cat) => (
              <tr key={cat.id}>
                <td className="px-6 py-4">{cat.id}</td>
                <td className="px-6 py-4">{cat.nom}</td>
                <td className="px-6 py-4">
                  {cat.imageUrl && (
                    <img
                      src={cat.imageUrl}
                      alt={cat.nom}
                      className="h-12 w-12 object-cover rounded"
                    />
                  )}
                </td>
                <td className="px-6 py-4 flex gap-2">
                  <button
                    className="bg-blue-500 hover:bg-blue-600 px-2 py-1 rounded text-sm"
                    onClick={() => handleEdit(cat)}
                  >
                    Modifier
                  </button>
                  <button
                    className="bg-red-500 hover:bg-red-600 px-2 py-1 rounded text-sm"
                    onClick={() => handleDelete(cat.id)}
                  >
                    Supprimer
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingCat ? "Modifier catégorie" : "Ajouter catégorie"}
      >
        <form onSubmit={handleSubmit(onSubmit)}>
          <input
            type="text"
            placeholder="Nom de la catégorie"
            className="w-full p-2 rounded bg-gray-700 text-white mb-2"
            {...register("nom", { required: true })}
          />
          <input
            type="text"
            placeholder="Lien de l'image"
            className="w-full p-2 rounded bg-gray-700 text-white mb-4"
            {...register("imageUrl")}
          />
          <button
            type="submit"
            className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded"
          >
            {editingCat ? "Modifier" : "Ajouter"}
          </button>
        </form>
      </Modal>
    </div>
  );
}
