import React from 'react';
import { Shield, LayoutDashboard, Search, History, Settings } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { name: 'Dashboard', icon: LayoutDashboard },
  { name: 'Analysis', icon: Search },
  { name: 'History', icon: History },
  { name: 'Settings', icon: Settings },
];

const Sidebar: React.FC = () => {
  return (
    <aside className="hidden md:flex md:flex-col md:w-64 bg-card border-r border-border p-4">
      <div className="flex items-center gap-2 mb-8">
        <Shield className="w-8 h-8 text-primary" />
        <h1 className="text-xl font-bold text-foreground">PhishGuard</h1>
      </div>
      <nav className="flex flex-col gap-2">
        {navItems.map((item, index) => (
          <a
            key={item.name}
            href="#"
            className={cn(
              'flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors',
              index === 1
                ? 'bg-accent text-accent-foreground'
                : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
            )}
          >
            <item.icon className="w-5 h-5" />
            <span>{item.name}</span>
          </a>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
