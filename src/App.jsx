import React, { useState } from "react";

export default function App() {
    const [formData, setFormData] = useState({
        titre: "",
        type: "Cours",
        matiere: "",
        niveau: "L1",
        description: "",
        tags: "",
        premium: false,
    });

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData({
            ...formData,
            [name]: type === "checkbox" ? checked : value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("📦 Données du formulaire :", formData);
        alert("✅ Formulaire soumis avec succès !");
    };

    return (
        <div className="min-h-screen flex flex-col items-center bg-gray-50 py-10">
            <div className="bg-white shadow-lg rounded-2xl w-full max-w-lg p-8">
                <h1 className="text-2xl font-bold text-gray-800 mb-6">
                    Informations du contenu
                </h1>

                <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Champ Titre */}
                    <div>
                        <label className="block font-semibold mb-2">Titre</label>
                        <input
                            type="text"
                            name="titre"
                            placeholder="Ex: Introduction à l'Intelligence Artificielle"
                            value={formData.titre}
                            onChange={handleChange}
                            className="w-full border border-gray-300 rounded-xl p-2 focus:ring-2 focus:ring-indigo-400 outline-none"
                        />
                    </div>

                    {/* Type de contenu */}
                    <div>
                        <label className="block font-semibold mb-2">Type de contenu</label>
                        <select
                            name="type"
                            value={formData.type}
                            onChange={handleChange}
                            className="w-full border border-gray-300 rounded-xl p-2 focus:ring-2 focus:ring-indigo-400 outline-none"
                        >
                            <option>Cours</option>
                            <option>TD</option>
                            <option>TP</option>
                            <option>Examen</option>
                        </select>
                    </div>

                    {/* Matière */}
                    <div>
                        <label className="block font-semibold mb-2">Matière</label>
                        <input
                            type="text"
                            name="matiere"
                            placeholder="Ex: Intelligence Artificielle"
                            value={formData.matiere}
                            onChange={handleChange}
                            className="w-full border border-gray-300 rounded-xl p-2 focus:ring-2 focus:ring-indigo-400 outline-none"
                        />
                    </div>

                    {/* Niveau */}
                    <div>
                        <label className="block font-semibold mb-2">Niveau</label>
                        <select
                            name="niveau"
                            value={formData.niveau}
                            onChange={handleChange}
                            className="w-full border border-gray-300 rounded-xl p-2 focus:ring-2 focus:ring-indigo-400 outline-none"
                        >
                            <option>L1</option>
                            <option>L2</option>
                            <option>L3</option>
                            <option>M1</option>
                            <option>M2</option>
                        </select>
                    </div>

                    {/* Description */}
                    <div>
                        <label className="block font-semibold mb-2">Description</label>
                        <textarea
                            name="description"
                            placeholder="Décrivez brièvement le contenu de ce document..."
                            value={formData.description}
                            onChange={handleChange}
                            className="w-full border border-gray-300 rounded-xl p-2 h-24 focus:ring-2 focus:ring-indigo-400 outline-none"
                        />
                    </div>

                    {/* Tags */}
                    <div>
                        <label className="block font-semibold mb-2">
                            Tags (séparés par des virgules)
                        </label>
                        <input
                            type="text"
                            name="tags"
                            placeholder="Ex: IA, Machine Learning, Python"
                            value={formData.tags}
                            onChange={handleChange}
                            className="w-full border border-gray-300 rounded-xl p-2 focus:ring-2 focus:ring-indigo-400 outline-none"
                        />
                    </div>

                    {/* Contenu Premium */}
                    <div className="flex items-center">
                        <input
                            type="checkbox"
                            name="premium"
                            checked={formData.premium}
                            onChange={handleChange}
                            className="mr-2 h-4 w-4 text-indigo-500 focus:ring-indigo-400"
                        />
                        <label>Contenu Premium (payant)</label>
                    </div>

                    {/* Bouton */}
                    <button
                        type="submit"
                        className="w-full bg-gradient-to-r from-purple-500 to-indigo-500 text-white font-semibold py-3 rounded-xl shadow-md hover:opacity-90 transition"
                    >
                        📤 Publier maintenant
                    </button>
                </form>
            </div>
        </div>
    );
}
