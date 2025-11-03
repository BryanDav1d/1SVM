"use client";

import Link from "next/link";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-primary-600 to-secondary-600 rounded-xl p-8 text-white">
        <h1 className="text-3xl font-bold mb-2">¡Bienvenido a LabMate! 🔬</h1>
        <p className="text-lg opacity-90">
          Tu asistente digital para gestión de laboratorio
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="text-3xl">🧪</div>
            <div className="text-2xl font-bold text-primary-700">0</div>
          </div>
          <h3 className="text-gray-600 font-medium">Experimentos</h3>
          <p className="text-sm text-gray-500 mt-1">Activos este mes</p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="text-3xl">📦</div>
            <div className="text-2xl font-bold text-secondary-700">0</div>
          </div>
          <h3 className="text-gray-600 font-medium">Reactivos</h3>
          <p className="text-sm text-gray-500 mt-1">En inventario</p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="text-3xl">⚠️</div>
            <div className="text-2xl font-bold text-yellow-600">0</div>
          </div>
          <h3 className="text-gray-600 font-medium">Alertas</h3>
          <p className="text-sm text-gray-500 mt-1">Pendientes</p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="text-3xl">🧮</div>
            <div className="text-2xl font-bold text-purple-700">8</div>
          </div>
          <h3 className="text-gray-600 font-medium">Calculadoras</h3>
          <p className="text-sm text-gray-500 mt-1">Disponibles</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">
          Acciones Rápidas
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link
            href="/dashboard/experiments"
            className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-all group"
          >
            <div className="text-4xl mb-2 group-hover:scale-110 transition-transform">
              🧪
            </div>
            <span className="font-medium text-gray-700 group-hover:text-primary-700">
              Nuevo Experimento
            </span>
          </Link>

          <Link
            href="/dashboard/inventory"
            className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-gray-300 rounded-lg hover:border-secondary-500 hover:bg-secondary-50 transition-all group"
          >
            <div className="text-4xl mb-2 group-hover:scale-110 transition-transform">
              📦
            </div>
            <span className="font-medium text-gray-700 group-hover:text-secondary-700">
              Añadir Reactivo
            </span>
          </Link>

          <Link
            href="/dashboard/calculator"
            className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-gray-300 rounded-lg hover:border-purple-500 hover:bg-purple-50 transition-all group"
          >
            <div className="text-4xl mb-2 group-hover:scale-110 transition-transform">
              🧮
            </div>
            <span className="font-medium text-gray-700 group-hover:text-purple-700">
              Calculadora
            </span>
          </Link>

          <Link
            href="/dashboard/alerts"
            className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-gray-300 rounded-lg hover:border-yellow-500 hover:bg-yellow-50 transition-all group"
          >
            <div className="text-4xl mb-2 group-hover:scale-110 transition-transform">
              🔔
            </div>
            <span className="font-medium text-gray-700 group-hover:text-yellow-700">
              Ver Alertas
            </span>
          </Link>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">
          Actividad Reciente
        </h2>
        <div className="text-center py-8 text-gray-500">
          <p>No hay actividad reciente</p>
          <p className="text-sm mt-2">
            Comienza registrando tu primer experimento o reactivo
          </p>
        </div>
      </div>
    </div>
  );
}
