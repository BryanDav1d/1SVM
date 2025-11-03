'use client';

import { useEffect, useState } from 'react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { supabase } from '@/lib/supabase/client';
import type { Experiment } from '@/types';
import Button from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';
import Modal from '@/components/ui/Modal';
import Input from '@/components/ui/Input';

export default function ExperimentsPage() {
  const [experiments, setExperiments] = useState<Experiment[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingExperiment, setEditingExperiment] = useState<Experiment | null>(null);
  const [formData, setFormData] = useState({
    nombre: '',
    descripcion: '',
    fecha: new Date().toISOString().split('T')[0],
  });

  useEffect(() => {
    loadExperiments();
  }, []);

  const loadExperiments = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data, error } = await supabase
        .from('experiments')
        .select('*')
        .eq('usuario_id', user.id)
        .order('fecha', { ascending: false });

      if (error) throw error;
      setExperiments(data || []);
    } catch (error) {
      console.error('Error loading experiments:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      if (editingExperiment) {
        const { error } = await supabase
          .from('experiments')
          .update({
            nombre: formData.nombre,
            descripcion: formData.descripcion,
            fecha: formData.fecha,
            updated_at: new Date().toISOString(),
          })
          .eq('id', editingExperiment.id);

        if (error) throw error;
      } else {
        const { error } = await supabase
          .from('experiments')
          .insert({
            nombre: formData.nombre,
            descripcion: formData.descripcion,
            fecha: formData.fecha,
            usuario_id: user.id,
          });

        if (error) throw error;
      }

      setShowModal(false);
      setEditingExperiment(null);
      setFormData({ nombre: '', descripcion: '', fecha: new Date().toISOString().split('T')[0] });
      loadExperiments();
    } catch (error) {
      console.error('Error saving experiment:', error);
    }
  };

  const handleEdit = (experiment: Experiment) => {
    setEditingExperiment(experiment);
    setFormData({
      nombre: experiment.nombre,
      descripcion: experiment.descripcion || '',
      fecha: experiment.fecha.split('T')[0],
    });
    setShowModal(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('¿Estás seguro de eliminar este experimento?')) return;

    try {
      const { error } = await supabase
        .from('experiments')
        .delete()
        .eq('id', id);

      if (error) throw error;
      loadExperiments();
    } catch (error) {
      console.error('Error deleting experiment:', error);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Experimentos</h1>
          <p className="text-gray-600 mt-1">Gestiona tus experimentos de laboratorio</p>
        </div>
        <Button onClick={() => setShowModal(true)}>
          Nuevo Experimento
        </Button>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
        </div>
      ) : experiments.length === 0 ? (
        <Card>
          <CardContent className="text-center py-12">
            <svg className="w-16 h-16 mx-auto text-gray-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
            </svg>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No hay experimentos</h3>
            <p className="text-gray-600 mb-4">Comienza registrando tu primer experimento</p>
            <Button onClick={() => setShowModal(true)}>
              Crear Experimento
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {experiments.map((experiment) => (
            <Card key={experiment.id} hover>
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">
                      {experiment.nombre}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {format(new Date(experiment.fecha), 'PPP', { locale: es })}
                    </p>
                  </div>
                </div>
                
                {experiment.descripcion && (
                  <p className="text-gray-700 text-sm mb-4 line-clamp-3">
                    {experiment.descripcion}
                  </p>
                )}

                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleEdit(experiment)}
                    className="flex-1"
                  >
                    Editar
                  </Button>
                  <Button
                    size="sm"
                    variant="danger"
                    onClick={() => handleDelete(experiment.id)}
                    className="flex-1"
                  >
                    Eliminar
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <Modal
        isOpen={showModal}
        onClose={() => {
          setShowModal(false);
          setEditingExperiment(null);
          setFormData({ nombre: '', descripcion: '', fecha: new Date().toISOString().split('T')[0] });
        }}
        title={editingExperiment ? 'Editar Experimento' : 'Nuevo Experimento'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Nombre del Experimento"
            value={formData.nombre}
            onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
            required
          />

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Descripción
            </label>
            <textarea
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              rows={4}
              value={formData.descripcion}
              onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
            />
          </div>

          <Input
            type="date"
            label="Fecha"
            value={formData.fecha}
            onChange={(e) => setFormData({ ...formData, fecha: e.target.value })}
            required
          />

          <div className="flex gap-3 pt-4">
            <Button type="submit" className="flex-1">
              {editingExperiment ? 'Actualizar' : 'Crear'}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setShowModal(false);
                setEditingExperiment(null);
                setFormData({ nombre: '', descripcion: '', fecha: new Date().toISOString().split('T')[0] });
              }}
              className="flex-1"
            >
              Cancelar
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
