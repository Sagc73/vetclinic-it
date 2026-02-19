export interface EmployeeData {
  firstName: string;
  lastName: string;
  managerEmail: string;
  startDate: string;
  division: string; // Administración vs Médica
  area: string;     // Cirugía, Finanzas, etc.
  role: string;     // Médico, Cajero, etc.
}

export enum AccessCategory {
  HARDWARE = 'Hardware',
  SOFTWARE = 'Software',
  NETWORK = 'Red/VPN',
  PHYSICAL = 'Acceso Físico'
}

export interface AccessItem {
  id: string;
  name: string;
  category: AccessCategory;
  description: string;
}

export type TabView = 'prototype' | 'guide';