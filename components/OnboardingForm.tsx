import React, { useState, useEffect } from 'react';
import { CATALOG, ORGANIZATION, RESTRICTED_AREAS } from '../constants';
import { EmployeeData, AccessItem } from '../types';
import AccessCard from './AccessCard';
import { User, Briefcase, Calendar, ChevronRight, CheckCircle, ArrowLeft, ShoppingCart, Trash2, CheckSquare, Building2, Stethoscope, AlertCircle, ShieldAlert } from 'lucide-react';

const OnboardingForm: React.FC = () => {
  const [step, setStep] = useState(1);
  const [employee, setEmployee] = useState<EmployeeData>({
    firstName: '',
    lastName: '',
    managerEmail: '',
    startDate: '',
    division: '',
    area: '',
    role: ''
  });
  
  // Reset child dropdowns when parent changes
  useEffect(() => {
    setEmployee(prev => ({...prev, area: '', role: ''}));
  }, [employee.division]);

  const [selectedAccess, setSelectedAccess] = useState<AccessItem[]>([]);
  const [biometricAreas, setBiometricAreas] = useState<string[]>([]);
  const [otherBiometricArea, setOtherBiometricArea] = useState('');
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Clear biometric details if Biometric Access is removed
  useEffect(() => {
    if (!selectedAccess.find(a => a.id === 'bio')) {
      setBiometricAreas([]);
      setOtherBiometricArea('');
    }
  }, [selectedAccess]);

  const toggleAccess = (item: AccessItem) => {
    if (selectedAccess.find(a => a.id === item.id)) {
      setSelectedAccess(selectedAccess.filter(a => a.id !== item.id));
    } else {
      setSelectedAccess([...selectedAccess, item]);
    }
  };

  const toggleBiometricArea = (area: string) => {
    if (biometricAreas.includes(area)) {
      setBiometricAreas(biometricAreas.filter(a => a !== area));
    } else {
      setBiometricAreas([...biometricAreas, area]);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setEmployee(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      console.log("Payload enviado a SharePoint:", { 
        header: employee, 
        details: selectedAccess,
        biometricConfig: {
          areas: biometricAreas,
          other: otherBiometricArea
        }
      });
    }, 1500);
  };

  const resetForm = () => {
    setStep(1);
    setEmployee({
      firstName: '',
      lastName: '',
      managerEmail: '',
      startDate: '',
      division: '',
      area: '',
      role: ''
    });
    setSelectedAccess([]);
    setBiometricAreas([]);
    setOtherBiometricArea('');
    setIsSuccess(false);
  };

  // Helper to get list options safely
  const divisions = Object.keys(ORGANIZATION);
  // @ts-ignore
  const currentAreas = employee.division ? ORGANIZATION[employee.division]?.areas || [] : [];
  // @ts-ignore
  const currentRoles = employee.division ? ORGANIZATION[employee.division]?.roles || [] : [];

  const isBiometricSelected = selectedAccess.some(a => a.id === 'bio');

  if (isSuccess) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-8 text-center animate-fade-in">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
          <CheckCircle className="w-10 h-10 text-green-600" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">¡Solicitud Procesada!</h2>
        <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 max-w-md mb-8 text-left text-sm">
          <p className="font-semibold text-gray-700 mb-2">Resumen de Contexto:</p>
          <ul className="space-y-1 text-gray-600">
            <li><strong>División:</strong> {employee.division}</li>
            <li><strong>Área:</strong> {employee.area}</li>
            <li><strong>Rol:</strong> {employee.role}</li>
          </ul>
          {isBiometricSelected && (
            <div className="mt-3 pt-3 border-t border-gray-200">
              <p className="font-semibold text-gray-700 mb-1">Acceso Biométrico:</p>
              <ul className="list-disc list-inside text-xs text-gray-600">
                {biometricAreas.map(area => (
                  <li key={area}>{area === 'Otras' ? `Otras: ${otherBiometricArea}` : area}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
        <button 
          onClick={resetForm}
          className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
        >
          Nueva Solicitud
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
      {/* Header Stepper */}
      <div className="bg-gray-50 border-b border-gray-200 p-4">
        <div className="flex items-center justify-between max-w-2xl mx-auto">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm transition-colors
                ${step >= s ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-500'}`}>
                {s}
              </div>
              <span className={`ml-2 text-sm font-medium hidden sm:block ${step >= s ? 'text-indigo-900' : 'text-gray-400'}`}>
                {s === 1 ? 'Perfil y Área' : s === 2 ? 'Tipos Solicitud' : 'Confirmar'}
              </span>
              {s < 3 && <div className="w-12 h-px bg-gray-300 mx-4 hidden sm:block" />}
            </div>
          ))}
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto p-6 bg-slate-50">
        <div className="max-w-4xl mx-auto">
          
          {/* STEP 1: Employee Data & Hierarchy */}
          {step === 1 && (
            <div className="animate-fade-in space-y-6">
              
              <div className="bg-blue-50 border border-blue-100 p-4 rounded-lg flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                <p className="text-sm text-blue-800">
                  <strong>Importante:</strong> Los permisos de SAC, Intersys y GALA se asignarán automáticamente según la combinación de <u>Área</u> y <u>Rol</u> seleccionada abajo.
                </p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2 mb-6">
                  <Building2 className="w-5 h-5 text-indigo-500" />
                  Estructura Organizativa
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                   {/* 1. DIVISION */}
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">División / Macro Área</label>
                    <div className="relative">
                      <select 
                        name="division" 
                        value={employee.division} 
                        onChange={handleInputChange}
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none bg-white appearance-none"
                      >
                        <option value="">-- Seleccionar División --</option>
                        {divisions.map(d => <option key={d} value={d}>{d}</option>)}
                      </select>
                      <div className="absolute right-3 top-3 pointer-events-none">
                        <ChevronRight className="w-4 h-4 text-gray-400 rotate-90" />
                      </div>
                    </div>
                  </div>

                  {/* 2. AREA (Dependent on Division) */}
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Área Específica</label>
                    <div className="relative">
                      <select 
                        name="area" 
                        value={employee.area} 
                        onChange={handleInputChange}
                        disabled={!employee.division}
                        className={`w-full px-4 py-2.5 border rounded-lg outline-none appearance-none transition-colors
                          ${!employee.division ? 'bg-gray-100 border-gray-200 text-gray-400 cursor-not-allowed' : 'bg-white border-gray-300 focus:ring-2 focus:ring-indigo-500'}`}
                      >
                        <option value="">
                          {!employee.division ? 'Seleccione División primero' : '-- Seleccionar Área --'}
                        </option>
                        {currentAreas.map((a: string) => <option key={a} value={a}>{a}</option>)}
                      </select>
                      <div className="absolute right-3 top-3 pointer-events-none">
                        <ChevronRight className="w-4 h-4 text-gray-400 rotate-90" />
                      </div>
                    </div>
                  </div>

                  {/* 3. ROL (Dependent on Division) */}
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-sm font-bold text-gray-700">Rol Funcional</label>
                    <div className="relative">
                      <Briefcase className="absolute left-3 top-2.5 text-gray-400 w-5 h-5" />
                      <select 
                        name="role" 
                        value={employee.role} 
                        onChange={handleInputChange}
                        disabled={!employee.division}
                        className={`w-full pl-10 pr-4 py-2.5 border rounded-lg outline-none appearance-none transition-colors
                          ${!employee.division ? 'bg-gray-100 border-gray-200 text-gray-400 cursor-not-allowed' : 'bg-white border-gray-300 focus:ring-2 focus:ring-indigo-500'}`}
                      >
                         <option value="">
                          {!employee.division ? 'Seleccione División primero' : '-- Seleccionar Rol --'}
                        </option>
                        {currentRoles.map((r: string) => <option key={r} value={r}>{r}</option>)}
                      </select>
                    </div>
                  </div>
                </div>

                <div className="h-px bg-gray-100 my-6" />

                <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2 mb-6">
                  <User className="w-5 h-5 text-indigo-500" />
                  Datos Personales
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Nombre</label>
                    <input 
                      type="text" 
                      name="firstName" 
                      value={employee.firstName} 
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Apellido</label>
                    <input 
                      type="text" 
                      name="lastName" 
                      value={employee.lastName} 
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Fecha de Inicio</label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-2.5 text-gray-400 w-4 h-4" />
                      <input 
                        type="date" 
                        name="startDate" 
                        value={employee.startDate} 
                        onChange={handleInputChange}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Email Jefe Directo (Aprobador)</label>
                    <input 
                      type="email" 
                      name="managerEmail" 
                      value={employee.managerEmail} 
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                      placeholder="director@clinica.com"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: Access Selection */}
          {step === 2 && (
            <div className="animate-fade-in space-y-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <CheckSquare className="w-5 h-5 text-indigo-600" />
                  <h3 className="text-lg font-semibold text-gray-800">Seleccione Tipos de Solicitud</h3>
                </div>
                <span className="text-sm font-medium bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full">
                  {selectedAccess.length} seleccionados
                </span>
              </div>
              
              {/* Context Reminder */}
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 mb-4 text-sm text-slate-600 flex gap-2">
                <Stethoscope className="w-4 h-4 mt-0.5" />
                <span>
                  Configurando para: <strong>{employee.division}</strong> <ChevronRight className="inline w-3 h-3" /> <strong>{employee.area}</strong> ({employee.role})
                </span>
              </div>

              {/* Catalog Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {CATALOG.map((item) => (
                  <AccessCard 
                    key={item.id} 
                    item={item} 
                    isSelected={!!selectedAccess.find(a => a.id === item.id)}
                    onToggle={toggleAccess}
                  />
                ))}
              </div>

              {/* Biometric Configuration Panel - Shows only if 'bio' is selected */}
              {isBiometricSelected && (
                <div className="mt-8 bg-amber-50 border border-amber-200 rounded-xl p-5 animate-in slide-in-from-top-4 duration-300">
                  <div className="flex items-start gap-3 mb-4">
                    <ShieldAlert className="w-6 h-6 text-amber-600 mt-0.5" />
                    <div>
                      <h4 className="font-bold text-gray-800 text-lg">Configuración: Acceso Biométrico</h4>
                      <p className="text-sm text-gray-600">Marque la(s) área(s) de alta restricción a las que el Usuario necesita acceso:</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pl-2">
                    {RESTRICTED_AREAS.map((area) => (
                      <div key={area} className="flex items-start gap-2">
                         <input 
                           type="checkbox" 
                           id={`bio-${area}`}
                           checked={biometricAreas.includes(area)}
                           onChange={() => toggleBiometricArea(area)}
                           className="mt-1 w-4 h-4 text-amber-600 border-gray-300 rounded focus:ring-amber-500"
                         />
                         <div className="w-full">
                           <label htmlFor={`bio-${area}`} className="text-sm text-gray-700 cursor-pointer select-none">
                             {area}
                           </label>
                           {/* Show text input if "Otras" is checked */}
                           {area === 'Otras' && biometricAreas.includes('Otras') && (
                             <input 
                               type="text" 
                               value={otherBiometricArea}
                               onChange={(e) => setOtherBiometricArea(e.target.value)}
                               placeholder="Especifique otra área..."
                               className="mt-1 w-full px-3 py-1 text-sm border border-gray-300 rounded-md focus:outline-none focus:border-amber-500"
                               autoFocus
                             />
                           )}
                         </div>
                      </div>
                    ))}
                  </div>
                  {biometricAreas.length === 0 && (
                    <p className="mt-3 text-xs text-red-500 font-medium pl-1">* Seleccione al menos una área restringida.</p>
                  )}
                </div>
              )}
            </div>
          )}

          {/* STEP 3: Summary */}
          {step === 3 && (
            <div className="animate-fade-in space-y-6">
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
                  <h3 className="text-lg font-semibold text-gray-800">Resumen de Solicitud</h3>
                </div>
                <div className="p-6">
                  <div className="grid grid-cols-2 gap-y-4 text-sm mb-6 pb-6 border-b border-gray-100">
                    <div className="col-span-2 md:col-span-1">
                      <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Empleado</span>
                      <p className="font-medium text-base text-gray-900">{employee.firstName} {employee.lastName}</p>
                      <p className="text-gray-500">{employee.managerEmail}</p>
                    </div>
                    <div className="col-span-2 md:col-span-1">
                      <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Contexto Organizativo</span>
                      <p className="font-medium text-base text-gray-900">{employee.area}</p>
                      <p className="text-gray-500">{employee.division} - {employee.role}</p>
                    </div>
                  </div>

                  <h4 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                    <ShoppingCart className="w-4 h-4" />
                    Detalle de Solicitudes ({selectedAccess.length})
                  </h4>
                  
                  {selectedAccess.length === 0 ? (
                    <div className="p-4 bg-orange-50 text-orange-600 rounded-lg text-sm border border-orange-100">
                      Advertencia: No ha seleccionado ningún tipo de solicitud.
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {selectedAccess.map(item => (
                        <div key={item.id} className="bg-slate-50 rounded-lg border border-slate-100 p-3">
                          <div className="flex justify-between items-center">
                            <div className="flex items-center gap-3">
                              <div className="w-2 h-2 rounded-full bg-indigo-500"></div>
                              <div>
                                <p className="text-sm font-medium text-gray-900">{item.name}</p>
                                <p className="text-xs text-gray-500">{item.category}</p>
                              </div>
                            </div>
                            <button onClick={() => toggleAccess(item)} className="text-gray-400 hover:text-red-500 transition-colors">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                          
                          {/* Show Biometric Details in Summary */}
                          {item.id === 'bio' && biometricAreas.length > 0 && (
                            <div className="mt-2 ml-5 p-2 bg-white border border-gray-200 rounded text-xs text-gray-600">
                              <span className="font-semibold block mb-1 text-amber-600">Áreas Restringidas Solicitadas:</span>
                              <ul className="list-disc list-inside">
                                {biometricAreas.map(area => (
                                  <li key={area}>{area === 'Otras' ? `Otras: ${otherBiometricArea}` : area}</li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Footer Controls */}
      <div className="p-4 bg-white border-t border-gray-200 flex justify-between items-center">
        {step > 1 ? (
          <button 
            onClick={() => setStep(step - 1)}
            className="flex items-center gap-2 px-5 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors font-medium text-sm"
          >
            <ArrowLeft className="w-4 h-4" /> Atrás
          </button>
        ) : (
          <div></div>
        )}

        {step < 3 ? (
          <button 
            onClick={() => {
              if (step === 2 && isBiometricSelected && biometricAreas.length === 0) {
                alert("Por favor seleccione al menos una área restringida para el acceso biométrico.");
                return;
              }
              setStep(step + 1);
            }}
            disabled={step === 1 && (!employee.firstName || !employee.lastName || !employee.area || !employee.role)}
            className={`flex items-center gap-2 px-6 py-2 rounded-lg text-white font-medium transition-colors text-sm
              ${step === 1 && (!employee.firstName || !employee.area || !employee.role) 
                ? 'bg-gray-300 cursor-not-allowed' 
                : 'bg-indigo-600 hover:bg-indigo-700 shadow-md hover:shadow-lg'}`}
          >
            Siguiente <ChevronRight className="w-4 h-4" />
          </button>
        ) : (
          <button 
            onClick={handleSubmit}
            disabled={isSubmitting || selectedAccess.length === 0}
            className={`flex items-center gap-2 px-8 py-2 rounded-lg text-white font-medium transition-all text-sm
              ${(isSubmitting || selectedAccess.length === 0) 
                ? 'bg-gray-400 cursor-not-allowed' 
                : 'bg-green-600 hover:bg-green-700 shadow-md hover:shadow-lg'}`}
          >
            {isSubmitting ? 'Enviando...' : 'Confirmar Solicitud'}
          </button>
        )}
      </div>
    </div>
  );
};

export default OnboardingForm;