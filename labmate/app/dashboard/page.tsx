'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader } from '@/components/ui/Card';
import { supabase } from '@/lib/supabase/client';

export default function DashboardPage() {
  const [stats, setStats] = useState({
    experiments: 0,
    inventory: 0,
    alerts: 0,
  });

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const [experimentsRes, inventoryRes, alertsRes] = await Promise.all([
        supabase.from('experiments').select('id', { count: 'exact', head: true }).eq('usuario_id', user.id),
        supabase.from('inventory').select('id', { count: 'exact', head: true }).eq('usuario_id', user.id),
        supabase.from('alerts').select('id', { count: 'exact', head: true }).eq('usuario_id', user.id).eq('leida', false),
      ]);

      setStats({
        experiments: experimentsRes.count || 0,
        inventory: inventoryRes.count || 0,
        alerts: alertsRes.count || 0,
      });
    } catch (error) {
      console.error('Error loading stats:', error);
    }
  };

  const quickActions = [
    {
      title: 'Experimentos',
      description: 'Registra y gestiona tus experimentos',
      href: '/dashboard/experiments',
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
      ),
      color: 'bg-blue-500',
      count: stats.experiments,
    },
    {
      title: 'Inventario',
      description: 'Administra reactivos y materiales',
      href: '/dashboard/inventory',
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
      ),
      color: 'bg-green-500',
      count: stats.inventory,
    },
    {
      title: 'Calculadora',
      description: 'Realiza cálculos científicos',
      href: '/dashboard/calculator',
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
      ),
      color: 'bg-purple-500',
      count: null,
    },
    {
      title: 'Alertas',
      description: 'Revisa notificaciones importantes',
      href: '/dashboard/alerts',
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
        </svg>
      ),
      color: 'bg-red-500',
      count: stats.alerts,
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-1">Bienvenido a tu espacio de trabajo</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {quickActions.map((action) => (
          <Link key={action.href} href={action.href}>
            <Card hover className="h-full cursor-pointer transition-transform hover:scale-105">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className={`${action.color} text-white p-3 rounded-lg`}>
                    {action.icon}
                  </div>
                  {action.count !== null && (
                    <span className="text-2xl font-bold text-gray-900">
                      {action.count}
                    </span>
                  )}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mt-4">
                  {action.title}
                </h3>
                <p className="text-sm text-gray-600 mt-1">
                  {action.description}
                </p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <h2 className="text-xl font-semibold text-gray-900">Actividad Reciente</h2>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 text-center py-8">
              No hay actividad reciente
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <h2 className="text-xl font-semibold text-gray-900">Accesos Rápidos</h2>
          </CardHeader>
          <CardContent className="space-y-3">
            <Link
              href="/dashboard/experiments"
              className="block p-3 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <div className="font-medium text-gray-900">Nuevo Experimento</div>
              <div className="text-sm text-gray-600">Registra un nuevo experimento</div>
            </Link>
            <Link
              href="/dashboard/inventory"
              className="block p-3 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <div className="font-medium text-gray-900">Añadir Reactivo</div>
              <div className="text-sm text-gray-600">Agrega un reactivo al inventario</div>
            </Link>
            <Link
              href="/dashboard/calculator"
              className="block p-3 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <div className="font-medium text-gray-900">Calculadora C1V1=C2V2</div>
              <div className="text-sm text-gray-600">Calcula diluciones rápidamente</div>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
