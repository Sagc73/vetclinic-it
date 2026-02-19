import React from 'react';
import { AccessItem, AccessCategory } from '../types';
import { Monitor, Wifi, Key, Database, Plus, Check, Mail, Lock, ShieldCheck, Activity } from 'lucide-react';

interface AccessCardProps {
  item: AccessItem;
  isSelected: boolean;
  onToggle: (item: AccessItem) => void;
}

const AccessCard: React.FC<AccessCardProps> = ({ item, isSelected, onToggle }) => {
  const getIcon = (item: AccessItem) => {
    const name = item.name.toLowerCase();
    
    // Smart Icon Detection based on naming conventions
    if (name.includes('correo') || name.includes('email')) return <Mail className="w-5 h-5 text-blue-400" />;
    if (name.includes('vpn')) return <Lock className="w-5 h-5 text-red-500" />;
    if (name.includes('sac') || name.includes('clínico')) return <Activity className="w-5 h-5 text-rose-500" />;
    if (name.includes('biométrico') || name.includes('biometrico')) return <ShieldCheck className="w-5 h-5 text-amber-500" />;
    if (name.includes('erp') || name.includes('financiero')) return <Database className="w-5 h-5 text-emerald-600" />;

    // Fallback to Category defaults
    switch (item.category) {
      case AccessCategory.HARDWARE: return <Monitor className="w-5 h-5 text-gray-600" />;
      case AccessCategory.NETWORK: return <Wifi className="w-5 h-5 text-purple-500" />;
      case AccessCategory.PHYSICAL: return <Key className="w-5 h-5 text-amber-500" />;
      case AccessCategory.SOFTWARE: return <Database className="w-5 h-5 text-indigo-500" />;
      default: return <Database className="w-5 h-5" />;
    }
  };

  return (
    <div 
      onClick={() => onToggle(item)}
      className={`relative cursor-pointer border rounded-lg p-4 transition-all duration-200 shadow-sm flex flex-col gap-2 group
        ${isSelected 
          ? 'border-indigo-600 bg-indigo-50 ring-2 ring-indigo-200' 
          : 'border-gray-200 bg-white hover:border-indigo-300 hover:shadow-md'
        }`}
    >
      <div className="flex justify-between items-start">
        <div className={`p-2 rounded-md transition-colors ${isSelected ? 'bg-white' : 'bg-gray-50 group-hover:bg-indigo-50'}`}>
          {getIcon(item)}
        </div>
        <div className={`w-6 h-6 rounded-full flex items-center justify-center border transition-colors
          ${isSelected ? 'bg-indigo-600 border-indigo-600' : 'bg-white border-gray-300 group-hover:border-indigo-400'}
        `}>
          {isSelected ? <Check className="w-4 h-4 text-white" /> : <Plus className="w-4 h-4 text-gray-400 group-hover:text-indigo-500" />}
        </div>
      </div>
      
      <div>
        <h4 className={`font-semibold text-sm leading-tight mb-1 ${isSelected ? 'text-indigo-900' : 'text-gray-900'}`}>
          {item.name}
        </h4>
        <p className="text-xs text-gray-500 line-clamp-2">{item.description}</p>
      </div>
      
      <span className="text-[10px] uppercase font-bold tracking-wider text-gray-400 mt-auto pt-2">
        {item.category}
      </span>
    </div>
  );
};

export default AccessCard;