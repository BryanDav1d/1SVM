"use client";

import { useState } from "react";
import { processImage } from "@/lib/utils/ocr";

interface InventoryItem {
  id: string;
  nombre: string;
  lote: string;
  cantidad: number;
  unidad: string;
  caducidad: string;
  proveedor: string;
  ubicacion: string;
}

export default function InventoryPage() {
  const [items, setItems] = useState<InventoryItem[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [formData, setFormData] = useState({
    nombre: "",
    lote: "",
    cantidad: 0,
    unidad: "mL",
    caducidad: "",
    proveedor: "",
    ubicacion: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newItem: InventoryItem = {
      id: Date.now().toString(),
      ...formData,
    };
    setItems([newItem, ...items]);
    setFormData({
      nombre: "",
      lote: "",
      cantidad: 0,
      unidad: "mL",
      caducidad: "",
      proveedor: "",
      ubicacion: "",
    });
    setShowForm(false);
  };

  const handleOCRCapture = async () => {
    setProcessing(true);
    try {
      const input = document.createElement("input");
      input.type = "file";
      input.accept = "image/*";
      input.capture = "environment";

      input.onchange = async (e) => {
        const file = (e.target as HTMLInputElement).files?.[0];
        if (file) {
          try {
            const result = await processImage(file);
            
            // Autocompletar formulario con datos extraídos
            if (result.fields) {
              setFormData({
                nombre: result.fields.nombre || formData.nombre,
                lote: result.fields.lote || formData.lote,
                cantidad: result.fields.cantidad
                  ? parseFloat(result.fields.cantidad)
                  : formData.cantidad,
                unidad: formData.unidad,
                caducidad: result.fields.caducidad || formData.caducidad,
                proveedor: result.fields.proveedor || formData.proveedor,
                ubicacion: formData.ubicacion,
              });
            }
            
            alert(`OCR completado con ${result.confidence.toFixed(1)}% de confianza`);
          } catch (error) {
            console.error("Error en OCR:", error);
            alert("Error al procesar la imagen. Intenta con otra foto.");
          }
        }
        setProcessing(false);
      };

      input.click();
    } catch (error) {
      console.error("Error al capturar imagen:", error);
      setProcessing(false);
    }
  };

  const handleDelete = (id: string) => {
    if (confirm("¿Estás seguro de eliminar este reactivo?")) {
      setItems(items.filter((item) => item.id !== id));
    }
  };

  const isExpiringSoon = (caducidad: string) => {
    if (!caducidad) return false;
    const expDate = new Date(caducidad);
    const today = new Date();
    const diffDays = Math.ceil(
      (expDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
    );
    return diffDays <= 30 && diffDays >= 0;
  };

  const isExpired = (caducidad: string) => {
    if (!caducidad) return false;
    return new Date(caducidad) < new Date();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Inventario</h1>
          <p className="text-gray-600 mt-1">
            Gestiona reactivos y materiales de laboratorio
          </p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="px-6 py-3 bg-secondary-600 text-white rounded-lg font-semibold hover:bg-secondary-700 transition-colors"
        >
          {showForm ? "Cancelar" : "+ Añadir Reactivo"}
        </button>
      </div>

      {/* Form */}
      {showForm && (
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-800">
              Nuevo Reactivo
            </h2>
            <button
              onClick={handleOCRCapture}
              disabled={processing}
              className="px-4 py-2 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition-colors disabled:opacity-50 flex items-center gap-2"
            >
              📸 {processing ? "Procesando..." : "Escanear Etiqueta"}
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nombre del Reactivo *
                </label>
                <input
                  type="text"
                  value={formData.nombre}
                  onChange={(e) =>
                    setFormData({ ...formData, nombre: e.target.value })
                  }
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-secondary-500 focus:border-transparent outline-none"
                  placeholder="Ej: Etanol 96%"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Lote
                </label>
                <input
                  type="text"
                  value={formData.lote}
                  onChange={(e) =>
                    setFormData({ ...formData, lote: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-secondary-500 focus:border-transparent outline-none"
                  placeholder="Ej: LOT-2024-001"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Cantidad *
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.cantidad}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      cantidad: parseFloat(e.target.value),
                    })
                  }
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-secondary-500 focus:border-transparent outline-none"
                  placeholder="0"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Unidad *
                </label>
                <select
                  value={formData.unidad}
                  onChange={(e) =>
                    setFormData({ ...formData, unidad: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-secondary-500 focus:border-transparent outline-none"
                >
                  <option value="mL">mL</option>
                  <option value="L">L</option>
                  <option value="µL">µL</option>
                  <option value="g">g</option>
                  <option value="kg">kg</option>
                  <option value="mg">mg</option>
                  <option value="µg">µg</option>
                  <option value="unidades">unidades</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Fecha de Caducidad
                </label>
                <input
                  type="date"
                  value={formData.caducidad}
                  onChange={(e) =>
                    setFormData({ ...formData, caducidad: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-secondary-500 focus:border-transparent outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Proveedor
                </label>
                <input
                  type="text"
                  value={formData.proveedor}
                  onChange={(e) =>
                    setFormData({ ...formData, proveedor: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-secondary-500 focus:border-transparent outline-none"
                  placeholder="Ej: Sigma-Aldrich"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Ubicación
                </label>
                <input
                  type="text"
                  value={formData.ubicacion}
                  onChange={(e) =>
                    setFormData({ ...formData, ubicacion: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-secondary-500 focus:border-transparent outline-none"
                  placeholder="Ej: Refrigerador A, Estante 2"
                />
              </div>
            </div>

            <div className="flex gap-3">
              <button
                type="submit"
                className="px-6 py-2 bg-secondary-600 text-white rounded-lg font-semibold hover:bg-secondary-700 transition-colors"
              >
                Guardar Reactivo
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
              >
                Cancelar
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Inventory List */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">
          Reactivos en Stock ({items.length})
        </h2>

        {items.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <div className="text-6xl mb-4">📦</div>
            <p className="text-lg font-medium">No hay reactivos registrados</p>
            <p className="text-sm mt-2">
              Añade tu primer reactivo o usa el escáner OCR
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                    Nombre
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                    Lote
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                    Cantidad
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                    Caducidad
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                    Ubicación
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                    Acciones
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {items.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm text-gray-800">
                      {item.nombre}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600">
                      {item.lote || "-"}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600">
                      {item.cantidad} {item.unidad}
                    </td>
                    <td className="px-4 py-3 text-sm">
                      {item.caducidad ? (
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${
                            isExpired(item.caducidad)
                              ? "bg-red-100 text-red-700"
                              : isExpiringSoon(item.caducidad)
                              ? "bg-yellow-100 text-yellow-700"
                              : "bg-green-100 text-green-700"
                          }`}
                        >
                          {new Date(item.caducidad).toLocaleDateString("es-ES")}
                        </span>
                      ) : (
                        "-"
                      )}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600">
                      {item.ubicacion || "-"}
                    </td>
                    <td className="px-4 py-3 text-sm">
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="text-red-500 hover:text-red-700"
                      >
                        🗑️
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
