import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto text-center">
          {/* Hero Section */}
          <div className="mb-12">
            <h1 className="text-5xl md:text-6xl font-bold text-primary-700 mb-4">
              LabMate
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 mb-2">
              Tu asistente digital de laboratorio
            </p>
            <p className="text-lg text-gray-600">
              Gestiona experimentos, inventario y cálculos científicos en un solo lugar
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="text-4xl mb-4">🧪</div>
              <h3 className="text-xl font-semibold text-primary-700 mb-2">
                Experimentos
              </h3>
              <p className="text-gray-600">
                Registra y gestiona tus experimentos con imágenes y notas detalladas
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="text-4xl mb-4">📦</div>
              <h3 className="text-xl font-semibold text-primary-700 mb-2">
                Inventario
              </h3>
              <p className="text-gray-600">
                Controla reactivos, materiales y recibe alertas de caducidad
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="text-4xl mb-4">📸</div>
              <h3 className="text-xl font-semibold text-primary-700 mb-2">
                OCR Inteligente
              </h3>
              <p className="text-gray-600">
                Captura etiquetas con tu cámara y extrae información automáticamente
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="text-4xl mb-4">🧮</div>
              <h3 className="text-xl font-semibold text-primary-700 mb-2">
                Calculadora Científica
              </h3>
              <p className="text-gray-600">
                Diluciones, concentraciones, pH y más fórmulas de laboratorio
              </p>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/auth/login"
              className="w-full sm:w-auto px-8 py-4 bg-primary-600 text-white rounded-lg font-semibold text-lg hover:bg-primary-700 transition-colors shadow-lg"
            >
              Iniciar Sesión
            </Link>
            <Link
              href="/auth/register"
              className="w-full sm:w-auto px-8 py-4 bg-secondary-600 text-white rounded-lg font-semibold text-lg hover:bg-secondary-700 transition-colors shadow-lg"
            >
              Registrarse
            </Link>
          </div>

          {/* Footer Info */}
          <div className="mt-16 text-gray-600">
            <p className="text-sm">
              Desarrollado para estudiantes de biotecnología de la ESPE
            </p>
            <p className="text-xs mt-2">
              Compatible con navegadores modernos y dispositivos móviles (PWA)
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
