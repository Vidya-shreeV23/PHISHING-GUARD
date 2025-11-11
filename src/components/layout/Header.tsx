import React from 'react';
import { Bell, UserCircle, Menu } from 'lucide-react';
import { Button } from '@/components/ui/Button';

const Header: React.FC = () => {
  return (
    <header className="flex items-center justify-between md:justify-end h-16 px-4 md:px-8 border-b border-border">
      <Button variant="ghost" size="icon" className="md:hidden">
        <Menu className="w-6 h-6" />
      </Button>
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon">
          <Bell className="w-5 h-5 text-muted-foreground" />
        </Button>
        <Button variant="ghost" size="icon">
          <UserCircle className="w-6 h-6 text-muted-foreground" />
        </Button>
      </div>
    </header>
  );
};

export default Header;
