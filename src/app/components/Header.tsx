import { Play, ChevronDown, MoreHorizontal, Bell, Zap } from 'lucide-react';

interface HeaderProps {
  onSave: () => void;
  onPublish: () => void;
  saved: boolean;
}

export function Header({ onSave, onPublish, saved }: HeaderProps) {
  return (
    <div className="h-13 bg-[#13191F] border-b border-white/[0.06] flex items-center px-5 gap-3 flex-shrink-0 z-10" style={{ height: '52px' }}>
      {/* Logo + Title */}
      <div className="flex items-center gap-2.5">
        <div className="w-7 h-7 rounded-lg bg-[#537D57] flex items-center justify-center flex-shrink-0">
          <Play className="w-3.5 h-3.5 text-white" fill="white" />
        </div>
        <span className="text-white text-sm font-medium tracking-tight">Theme Studio Pro</span>
      </div>

      {/* Draft badge */}
      <button className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#1A2420] border border-[#537D57]/25 text-[#B7D3AE] hover:border-[#537D57]/50 transition-colors" style={{ fontSize: '11px' }}>
        <span className="w-1.5 h-1.5 rounded-full bg-[#B7D3AE] inline-block"></span>
        Draft
        <ChevronDown className="w-3 h-3 ml-0.5 opacity-70" />
      </button>

      <div className="flex-1" />

      {/* Credits pill */}
      <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1B2229] border border-white/[0.06]" style={{ fontSize: '12px' }}>
        <Zap className="w-3 h-3 text-[#B7D3AE]" />
        <span className="text-[#AAB3BC]">2.400</span>
        <span className="text-[#5A6470]">créditos</span>
      </div>

      {/* Save draft */}
      <button
        onClick={onSave}
        className="px-3.5 py-1.5 text-[#AAB3BC] hover:text-white hover:bg-[#1B2229] rounded-lg transition-all border border-transparent hover:border-white/[0.06]"
        style={{ fontSize: '13px' }}
      >
        {saved ? '✓ Salvo' : 'Salvar rascunho'}
      </button>

      {/* Publish */}
      <button
        onClick={onPublish}
        className="px-4 py-1.5 bg-[#537D57] hover:bg-[#5E8A62] text-white rounded-lg transition-all shadow-sm"
        style={{ fontSize: '13px' }}
      >
        Publicar
      </button>

      {/* More */}
      <button className="w-8 h-8 rounded-lg flex items-center justify-center text-[#5A6470] hover:text-[#AAB3BC] hover:bg-[#1B2229] transition-all">
        <MoreHorizontal className="w-4 h-4" />
      </button>

      {/* Avatar */}
      <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#537D57] to-[#3C6647] flex items-center justify-center text-white flex-shrink-0 cursor-pointer" style={{ fontSize: '11px' }}>
        JD
      </div>
    </div>
  );
}
