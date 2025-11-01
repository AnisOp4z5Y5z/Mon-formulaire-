import React, { useState } from "react";

export default function App() {
  const [files, setFiles] = useState([]);

  const handleFileChange = (e) => {
    const selectedFiles = Array.from(e.target.files);
    setFiles((prevFiles) => [...prevFiles, ...selectedFiles]);
  };

  const handleRemoveFile = (index) => {
    setFiles((prevFiles) => prevFiles.filter((_, i) => i !== index));
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-10 px-4">
      <div className="max-w-2xl w-full bg-white p-8 rounded-2xl shadow-lg">
        {/* Titre principal */}
        <h1 className="text-2xl font-bold text-gray-800 mb-2 text-center">
          Publier un nouveau contenu
        </h1>
        <p className="text-gray-500 text-center mb-8">
          Partagez vos cours, TD ou ressources avec les étudiants
        </p>

        {/* Zone de glisser-déposer */}
        <label
          htmlFor="file-upload"
          className="w-full border-2 border-dashed border-blue-400 rounded-xl flex flex-col items-center justify-center py-12 cursor-pointer hover:bg-blue-50 transition"
        >
          <img
            src="https://cdn-icons-png.flaticon.com/512/2991/2991108.png"
            alt="upload"
            className="w-16 mb-3 opacity-80"
          />
          <p className="text-gray-700 font-medium">
            Glissez vos fichiers ici
          </p>
          <p className="text-gray-400 text-sm mt-1">
            ou cliquez pour parcourir
          </p>
          <p className="text-xs text-gray-400 mt-2">
            PDF, DOCX, PPT, Images, Vidéos, ZIP (Max 50 Mo)
          </p>
          <input
            id="file-upload"
            type="file"
            multiple
            onChange={handleFileChange}
            className="hidden"
          />
        </label>

        {/* Liste des fichiers sélectionnés */}
        {files.length > 0 && (
          <div className="mt-6">
            <h2 className="text-gray-700 font-semibold mb-3">
              Fichiers sélectionnés
            </h2>
            <ul className="space-y-2">
              {files.map((file, index) => (
                <li
                  key={index}
                  className="flex items-center justify-between bg-gray-100 p-3 rounded-lg"
                >
                  <div className="flex items-center space-x-3">
                    <span className="text-gray-600 font-medium">
                      {file.name}
                    </span>
                    <span className="text-gray-400 text-sm">
                      ({(file.size / (1024 * 1024)).toFixed(1)} Mo)
                    </span>
                  </div>
                  <button
                    onClick={() => handleRemoveFile(index)}
                    className="bg-red-500 hover:bg-red-600 text-white px-2 py-1 rounded-lg text-sm"
                  >
                    ✕
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Formulaire d'informations du contenu */}
        <div className="mt-10 border-t border-gray-200 pt-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">
            Informations du contenu
          </h2>

          <form className="space-y-4">
            <div>
              <label className="block text-gray-600 mb-1">Titre</label>
              <input
                type="text"
                placeholder="Ex: Introduction à l'Intelligence Artificielle"
                className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-400 outline-none"
              />
            </div>

            <div>
              <label className="block text-gray-600 mb-1">Type de contenu</label>
              <select className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-400 outline-none">
                <option>Cours</option>
                <option>TD</option>
                <option>TP</option>
                <option>Autre</option>
              </select>
            </div>

            <div>
              <label className="block text-gray-600 mb-1">Matière</label>
              <input
                type="text"
                placeholder="Ex: Intelligence Artificielle"
                className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-400 outline-none"
              />
            </div>

            <div>
              <label className="block text-gray-600 mb-1">Niveau</label>
              <select className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-400 outline-none">
                <option>L1</option>
                <option>L2</option>
                <option>L3</option>
                <option>M1</option>
                <option>M2</option>
              </select>
            </div>

            <div>
              <label className="block text-gray-600 mb-1">Description</label>
              <textarea
                placeholder="Décrivez brièvement le contenu de ce document..."
                className="w-full border rounded-lg p-2 h-24 resize-none focus:ring-2 focus:ring-blue-400 outline-none"
              ></textarea>
            </div>

            <div>
              <label className="block text-gray-600 mb-1">
                Tags (séparés par des virgules)
              </label>
              <input
                type="text"
                placeholder="Ex: IA, Machine Learning, Python"
                className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-400 outline-none"
              />
            </div>

            <div className="flex items-center space-x-2">
              <input id="premium" type="checkbox" />
              <label htmlFor="premium" className="text-gray-700">
                Contenu Premium (payant)
              </label>
            </div>

            <button
              type="submit"
              className="w-full mt-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white py-3 rounded-xl font-semibold hover:opacity-90 transition"
            >
              📤 Publier maintenant
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
