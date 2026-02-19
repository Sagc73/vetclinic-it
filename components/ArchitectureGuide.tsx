import React from 'react';
import { Database, Layout, Server, ArrowRight, Play, Layers } from 'lucide-react';

const ArchitectureGuide: React.FC = () => {
  return (
    <div className="h-full overflow-y-auto bg-slate-50 p-6">
      <div className="max-w-4xl mx-auto space-y-8 pb-12">
        
        {/* Intro */}
        <div className="bg-white p-8 rounded-xl shadow-sm border border-indigo-100">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Plan de Arquitectura Power Platform</h1>
          <p className="text-gray-600 leading-relaxed">
            Hemos actualizado la arquitectura para responder a la necesidad crítica de la clínica: <span className="font-semibold text-indigo-600">Contexto de Permisos</span> y detalles específicos como las <span className="font-semibold text-amber-600">Áreas Restringidas</span>.
          </p>
        </div>

        {/* Phase 1: Database */}
        <section className="space-y-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-blue-100 rounded-lg"><Database className="w-6 h-6 text-blue-600" /></div>
            <h2 className="text-xl font-bold text-gray-800">Fase 1: Estructura de Datos (Listas SharePoint)</h2>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="p-6 space-y-6">
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="border rounded-lg p-4 bg-gray-50">
                  <h3 className="font-bold text-gray-800 border-b border-gray-200 pb-2 mb-3">Lista 1: IT_Solicitudes_Header</h3>
                  <p className="text-xs text-gray-500 mb-2">Se agregaron campos para la jerarquía.</p>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li className="flex justify-between"><span className="font-mono text-xs bg-gray-200 p-1 rounded">Title</span> <span>Nombre del Empleado</span></li>
                    <li className="flex justify-between border-l-4 border-indigo-500 pl-2 bg-indigo-50"><span className="font-mono text-xs bg-white p-1 rounded font-bold">Division</span> <span>Elección (Admin/Médica)</span></li>
                    <li className="flex justify-between border-l-4 border-indigo-500 pl-2 bg-indigo-50"><span className="font-mono text-xs bg-white p-1 rounded font-bold">Area</span> <span>Texto (Ej. Cirugía)</span></li>
                    <li className="flex justify-between border-l-4 border-indigo-500 pl-2 bg-indigo-50"><span className="font-mono text-xs bg-white p-1 rounded font-bold">Rol</span> <span>Texto (Ej. Médico Vet.)</span></li>
                    <li className="flex justify-between"><span className="font-mono text-xs bg-gray-200 p-1 rounded">Estado</span> <span>Elección</span></li>
                  </ul>
                </div>

                <div className="border rounded-lg p-4 bg-gray-50">
                  <h3 className="font-bold text-gray-800 border-b border-gray-200 pb-2 mb-3">Lista 2: IT_Solicitudes_Detalle</h3>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li className="flex justify-between"><span className="font-mono text-xs bg-gray-200 p-1 rounded">Title</span> <span>Tipo Solicitud</span></li>
                    <li className="flex justify-between border-l-4 border-amber-500 pl-2 bg-amber-50"><span className="font-mono text-xs bg-white p-1 rounded font-bold">Detalles_Adicionales</span> <span>Múltiples líneas de texto (Para áreas restringidas)</span></li>
                    <li className="flex justify-between"><span className="font-mono text-xs bg-gray-200 p-1 rounded">ID_Solicitud</span> <span>Número (Link)</span></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Phase 2: Power Apps */}
        <section className="space-y-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-purple-100 rounded-lg"><Layout className="w-6 h-6 text-purple-600" /></div>
            <h2 className="text-xl font-bold text-gray-800">Fase 2: Frontend (Power Apps)</h2>
          </div>
          
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-6">
            
            {/* Conditional Visibility */}
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">Visibilidad Condicional (Biométrico)</h3>
              <p className="text-sm text-gray-600 mb-3">
                Para mostrar la lista de áreas restringidas SÓLO cuando se selecciona "Acceso Biométrico", agrupa los checkboxes en un Contenedor.
              </p>
              
              <div className="space-y-2">
                <p className="text-xs font-bold text-gray-500 uppercase">Propiedad "Visible" del Contenedor de Áreas</p>
                <div className="bg-slate-900 text-slate-100 p-3 rounded-lg font-mono text-xs">
                  {`// Comprueba si 'Acceso Biométrico' está en la colección del carrito
!IsBlank(
    LookUp(colCarrito, NombreAcceso = "Acceso Biométrico")
)`}
                </div>
              </div>
            </div>

            {/* Combobox Logic */}
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">Combo de Opción Múltiple</h3>
              <p className="text-sm text-gray-600 mb-3">
                En Power Apps, usa un control <strong>Combo Box</strong> para las áreas. 
                Activa la propiedad <code>SelectMultiple = true</code>.
              </p>
              <p className="text-sm text-gray-600">
                Al guardar, usa la función <code>Concat</code> para convertir las selecciones en un solo texto para SharePoint:
              </p>
              <div className="bg-slate-900 text-slate-100 p-3 rounded-lg font-mono text-xs mt-2">
                {`Concat(ComboBoxAreas.SelectedItems, Value, ", ")`}
              </div>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
};

export default ArchitectureGuide;