import { Palette, LayoutGrid, Play, Film, BookOpen, Settings } from 'lucide-react';

interface SidebarProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}

const navigationItems = [
  { id: 'branding', icon: Palette, label: 'Branding' },
  { id: 'menu', icon: LayoutGrid, label: 'Menu' },
  { id: 'player', icon: Play, label: 'Player' },
  { id: 'movies', icon: Film, label: 'Movies' },
  { id: 'catalog', icon: BookOpen, label: 'Catalog' },
  { id: 'settings', icon: Settings, label: 'Settings' },
];

export function Sidebar({ activeSection, onSectionChange }: SidebarProps) {
  return (
    <div className="w-[60px] bg-[#12171C] border-r border-white/[0.06] flex flex-col items-center pt-4 pb-4 gap-1 flex-shrink-0">
      {navigationItems.map((item) => {
        const Icon = item.icon;
        const isActive = activeSection === item.id;

        return (
          <button
            key={item.id}
            onClick={() => onSectionChange(item.id)}
            title={item.label}
            className={`
              w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-150
              ${isActive
                ? 'bg-[#1E2C22] text-[#B7D3AE]'
                : 'text-[#4A5562] hover:text-[#8A9099] hover:bg-[#1B2229]'
              }
            `}
          >
            <Icon className="w-[18px] h-[18px]" />
          </button>
        );
      })}

      <div className="flex-1" />

      {/* Bottom settings indicator */}
      <div className="w-10 h-px bg-white/[0.06] mb-2" />
      <div className="w-2 h-2 rounded-full bg-[#537D57]/40 mb-1" />
    </div>
  );
}
