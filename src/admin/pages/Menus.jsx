import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import toast, { Toaster } from "react-hot-toast";
import Modal from "../components/Modal";
import {
  getMenus,
  createMenu,
  updateMenu,
  deleteMenu,
} from "../../services/menuService";
import { fetchCategories } from "../../services/categorieService"; // 👈 tu dois créer ce service aussi

export default function Menus() {
  const [menus, setMenus] = useState([]);
  const [categories, setCategories] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMenu, setEditingMenu] = useState(null);

  const { register, handleSubmit, reset, setValue } = useForm();

  const fetchMenus = async () => {
    try {
      const data = await getMenus();
      setMenus(data);
    } catch {
      toast.error("Erreur de chargement des menus");
    }
  };

  const loadCategories = async () => {
    try {
      const data = await fetchCategories();
      setCategories(data);
    } catch {
      toast.error("Erreur de chargement des catégories");
    }
  };

  const onSubmit = async (formData) => {
    try {
      const data = new FormData();
      data.append("nom", formData.nom);
      data.append("description", formData.description);
      data.append("prix", formData.prix);
      data.append("disponible", formData.disponible ? "true" : "false");
      data.append("categorieId", formData.categorieId);

      if (formData.image[0]) {
        data.append("image", formData.image[0]); // input type="file"
      }

      if (editingMenu) {
        await updateMenu(editingMenu.id, data); // FormData pour PATCH
      } else {
        await createMenu(data); // FormData pour POST
      }

      toast.success(editingMenu ? "Menu modifié !" : "Menu ajouté !");
      reset();
      setEditingMenu(null);
      setIsModalOpen(false);
      fetchMenus();
    } catch (err) {
      toast.error("Erreur lors de l’enregistrement");
      console.error(err);
    }
  };  

  const handleEdit = (menu) => {
    setEditingMenu(menu);
    setIsModalOpen(true);

    // Pré-remplir le formulaire avec react-hook-form
    setValue("nom", menu.nom);
    setValue("description", menu.description);
    setValue("prix", menu.prix);
    setValue("categorieId", menu.categorie?.id || "");
    setValue("disponible", menu.disponible);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Supprimer ce menu ?")) {
      try {
        await deleteMenu(id);
        toast.success("Menu supprimé !");
        fetchMenus();
      } catch {
        toast.error("Erreur lors de la suppression");
      }
    }
  };

  // Charger menus et catégories
  useEffect(() => {
    fetchMenus();
    loadCategories();
  }, []);


  return (
    <div>
      <Toaster />
      <h2 className="text-3xl font-bold mb-6">Menus</h2>

      <button
        onClick={() => {
          reset();
          setEditingMenu(null);
          setIsModalOpen(true);
        }}
        className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded mb-4"
      >
        Ajouter un menu
      </button>

      <div className="overflow-auto bg-gray-800 rounded-lg shadow">
        <table className="min-w-full divide-y divide-gray-700 text-white">
          <thead>
            <tr>
              <th className="px-6 py-3 text-sm font-semibold">ID</th>
              <th className="px-6 py-3 text-sm font-semibold">Nom</th>
              <th className="px-6 py-3 text-sm font-semibold">Prix</th>
              <th className="px-6 py-3 text-sm font-semibold">Image</th>
              <th className="px-6 py-3 text-sm font-semibold">Disponible</th>
              <th className="px-6 py-3 text-sm font-semibold">Catégorie</th>
              <th className="px-6 py-3 text-sm font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-700">
            {menus && menus.length > 0 ? (
              menus.map((menu) => (
                <tr key={menu.id}>
                  <td className="px-6 py-4">{menu.id}</td>
                  <td className="px-6 py-4">{menu.nom}</td>
                  <td className="px-6 py-4">{menu.prix} $</td>
                  {/* Image */}
                  <td className="px-6 py-4">
                    <img
                      src={
                        menu.image
                          ? `http://localhost:3000/uploads/menus/${menu.image}`
                          : "https://via.placeholder.com/80"
                      }
                      alt={menu.nom}
                      className="w-20 h-20 object-cover rounded"
                    />
                  </td>
                  <td className="px-6 py-4">
                    {menu.disponible ? "OUI" : "NON"}
                  </td>
                  <td className="px-6 py-4">
                    {menu.categorie?.nom || "non signalé"}
                  </td>
                  <td className="px-6 py-4 flex gap-2">
                    <button
                      onClick={() => handleEdit(menu)}
                      className="bg-blue-500 hover:bg-blue-600 px-2 py-1 rounded text-sm"
                    >
                      Modifier
                    </button>
                    <button
                      onClick={() => handleDelete(menu.id)}
                      className="bg-red-500 hover:bg-red-600 px-2 py-1 rounded text-sm"
                    >
                      Supprimer
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="text-center py-4">
                  Aucun menu trouvé
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modal Formulaire */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingMenu ? "Modifier le menu" : "Ajouter un menu"}
      >
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <input
            {...register("nom", { required: true })}
            type="text"
            placeholder="Nom du menu"
            className="w-full p-2 rounded bg-gray-700 text-white"
          />
          <textarea
            {...register("description")}
            placeholder="Description"
            className="w-full p-2 rounded bg-gray-700 text-white"
          />
          <input
            {...register("prix", { required: true })}
            type="number"
            step="0.01"
            placeholder="Prix"
            className="w-full p-2 rounded bg-gray-700 text-white"
          />
          <input
            {...register("image")}
            type="file"
            accept="image/*"
            placeholder="Choisissez une image"
            className="w-full p-2 rounded bg-gray-700 text-white"
          />
          <select
            {...register("categorieId", { required: true })}
            className="w-full p-2 rounded bg-gray-700 text-white"
          >
            <option value="">-- Choisir catégorie --</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.nom}
              </option>
            ))}
          </select>
          <label className="flex items-center gap-2 text-white">
            <input type="checkbox" {...register("disponible")} />
            Disponible
          </label>
          <button
            type="submit"
            className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded"
          >
            {editingMenu ? "Modifier" : "Ajouter"}
          </button>
        </form>
      </Modal>
    </div>
  );
}