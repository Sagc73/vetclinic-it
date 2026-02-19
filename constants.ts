import { AccessCategory, AccessItem } from './types';

// Estructura Jerárquica basada en el Diagrama
export const ORGANIZATION = {
  "Administración": {
    areas: [
      "Call Center",
      "Compras",
      "Finanzas",
      "Planificacion y control de calidad",
      "Recursos Humanos",
      "Almacen",
      "Atencion al usuario"

    ],
    roles: [
      "Cajero Finanzas",
      "Técnico de Compras",
      "Técnico Bodegas",
      "Agente Call Center",
      "Jefe de Área"
    ]
  },
  "Área Médico Veterinaria": {
    areas: [
      "Consulta Externa",
      "Emergencias",
      "Hospitalización",
      "Cirugía",
      "Rehabilitación",
      "Laboratorio Clínico",
      "Medicamentos(Farmacia)",
      "Imagenologia",
      "Especialidades"
      
    ],
    roles: [
      "Médico Veterinario",
      "Auxiliar Veterinario",
      "Jefe Médico",
      "Técnico de Laboratorio"
    ]
  }
};

export const CATALOG: AccessItem[] = [
  // Sistemas Clínicos (SAC)
  { id: 'sac-new', name: 'Nuevo Usuario Expediente Clínico (SAC)', category: AccessCategory.SOFTWARE, description: 'Perfil ajustado al Área Médica seleccionada.' },
  { id: 'sac-mod', name: 'Modificación Permisos SAC', category: AccessCategory.SOFTWARE, description: 'Ajuste de roles o permisos en SAC.' },

  // ERP Financiero
  { id: 'erp-new', name: 'Nuevo Usuario ERP Financiero', category: AccessCategory.SOFTWARE, description: 'Acceso Intersys (Módulos según Área).' },
  { id: 'erp-mod', name: 'Modificación Permisos ERP (Intersys)', category: AccessCategory.SOFTWARE, description: 'Cambios en permisos financieros.' },

  // GALA
  { id: 'gala-new', name: 'Nuevo usuario GALA', category: AccessCategory.SOFTWARE, description: 'Alta en sistema de gestión GALA.' },
  { id: 'gala-mod', name: 'Modificacion usuario GALA', category: AccessCategory.SOFTWARE, description: 'Cambios en perfil de usuario GALA.' },

  // Servicios Generales IT
  { id: 'email', name: 'Correo Electrónico', category: AccessCategory.SOFTWARE, description: 'Cuenta corporativa Microsoft 365.' },
  { id: 'vpn', name: 'VPN', category: AccessCategory.NETWORK, description: 'Acceso remoto (Requiere justificación).' },
  { id: 'bio', name: 'Acceso Biométrico', category: AccessCategory.PHYSICAL, description: 'Registro de huella según zona de trabajo.' },

  // Hardware
  { id: 'hw-laptop', name: 'Laptop Corporativa', category: AccessCategory.HARDWARE, description: 'Equipo estándar.' },
  { id: 'hw-desk', name: 'Equipo de Escritorio', category: AccessCategory.HARDWARE, description: 'Workstation fija.' },
];

export const RESTRICTED_AREAS = [
  "Área Medica: Cirugía",
  "Área Medica: Hospitalización",
  "Áreas Administrativas (Finanzas/RRHH)",
  "Áreas Administrativas Call Center",
  "Data Center/Informática",
  "Cuartos Eléctricos",
  "Bodega Principales",
  "Caja Facturación",
  "Otras"
];