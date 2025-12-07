import React from 'react';
import { LayoutDashboard, LogOut, Sparkles, Zap, X } from 'lucide-react';

interface SidebarProps {
  currentView: 'dashboard' | 'playground';
  setCurrentView: (view: 'dashboard' | 'playground') => void;
  isOpen?: boolean;
  onClose?: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setCurrentView, isOpen = false, onClose }) => {
  const handleNavigation = (view: 'dashboard' | 'playground') => {
    setCurrentView(view);
    if (onClose) onClose();
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-white border-r border-gray-200">
      <div className="p-6 flex items-center justify-between border-b border-gray-100">
        <div className="flex items-center space-x-2">
          <div className="bg-indigo-600 p-2 rounded-lg">
             <Sparkles className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold text-gray-800">AutoRespondr</span>
        </div>
        {onClose && (
          <button onClick={onClose} className="md:hidden p-1 text-gray-500 hover:bg-gray-100 rounded-full">
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      <nav className="flex-1 p-4 space-y-2">
        <button
          onClick={() => handleNavigation('playground')}
          className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-colors ${
            currentView === 'playground'
              ? 'bg-indigo-50 text-indigo-700 font-medium'
              : 'text-gray-600 hover:bg-gray-50'
          }`}
        >
          <Zap className="w-5 h-5" />
          <span>Playground</span>
        </button>

        <button
          onClick={() => handleNavigation('dashboard')}
          className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-colors ${
            currentView === 'dashboard'
              ? 'bg-indigo-50 text-indigo-700 font-medium'
              : 'text-gray-600 hover:bg-gray-50'
          }`}
        >
          <LayoutDashboard className="w-5 h-5" />
          <span>Dashboard</span>
        </button>
      </nav>

      <div className="p-4 border-t border-gray-100">
        <div className="flex items-center space-x-3 px-4 py-3 text-gray-600">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold text-xs">
            JD
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="text-sm font-medium truncate">John Doe</p>
            <p className="text-xs text-gray-400 truncate">john@company.com</p>
          </div>
          <LogOut className="w-4 h-4 cursor-pointer hover:text-red-500" />
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden md:flex w-64 h-screen sticky top-0 flex-col">
        <SidebarContent />
      </div>

      {/* Mobile Sidebar (Drawer) */}
      <div className={`md:hidden fixed inset-0 z-50 transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="absolute inset-0 bg-black/50" onClick={onClose}></div>
        <div className="relative w-64 h-full bg-white shadow-xl">
          <SidebarContent />
        </div>
      </div>
    </>
  );
};

export default Sidebar;