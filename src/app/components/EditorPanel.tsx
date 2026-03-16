import { useState } from 'react';
import type { ReactNode, ElementType } from 'react';
import { Upload, Image, Palette, Layers, RotateCcw, Copy, Rocket, ChevronDown, Check } from 'lucide-react';

interface ThemeConfig {
  backgroundColor: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  textColor: string;
  borderRadius: number;
  shadowIntensity: number;
  transparency: number;
  menuStyle: string;
}

interface EditorPanelProps {
  theme: ThemeConfig;
  onThemeChange: (updates: Partial<ThemeConfig>) => void;
  activeSection: string;
}

const bgPresets = [
  '#001F18', '#0A0F14', '#1a1a2e', '#16213e', '#0d1117', '#0F1115',
];

function ColorRow({ label, colorKey, value, onChange }: { label: string; colorKey: string; value: string; onChange: (k: string, v: string) => void }) {
  return (
    <div className="flex items-center gap-3 py-2 px-3 rounded-xl bg-[#13191F] border border-white/[0.04] hover:border-white/[0.08] transition-colors group">
      <div className="relative flex-shrink-0">
        <input
          type="color"
          value={value}
          onChange={(e) => onChange(colorKey, e.target.value)}
          className="opacity-0 absolute inset-0 w-full h-full cursor-pointer"
        />
        <div
          className="w-8 h-8 rounded-lg border border-white/10 flex-shrink-0 shadow-inner"
          style={{ backgroundColor: value }}
        />
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-[#AAB3BC] truncate" style={{ fontSize: '12px' }}>{label}</div>
      </div>
      <div className="font-mono text-[#5A6470] group-hover:text-[#8A9099] transition-colors" style={{ fontSize: '11px' }}>
        {value.toUpperCase()}
      </div>
    </div>
  );
}

function SliderRow({ label, value, min, max, unit, onChange }: { label: string; value: number; min: number; max: number; unit: string; onChange: (v: number) => void }) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-[#8A9099]" style={{ fontSize: '12px' }}>{label}</span>
        <span className="text-white font-mono" style={{ fontSize: '12px' }}>{value}{unit}</span>
      </div>
      <div className="relative">
        <input
          type="range"
          min={min}
          max={max}
          value={value}
          onChange={(e) => onChange(parseInt(e.target.value))}
          className="w-full h-1.5 rounded-full appearance-none cursor-pointer bg-[#1B2229] accent-[#537D57]"
          style={{
            background: `linear-gradient(to right, #537D57 ${((value - min) / (max - min)) * 100}%, #1E2A35 ${((value - min) / (max - min)) * 100}%)`,
          }}
        />
      </div>
    </div>
  );
}

function SectionCard({ title, subtitle, icon: Icon, children }: { title: string; subtitle: string; icon: ElementType; children: ReactNode }) {
  return (
    <div className="bg-[#1B2229] rounded-2xl border border-white/[0.06] overflow-hidden">
      <div className="px-5 py-4 border-b border-white/[0.05] flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-[#13191F] flex items-center justify-center flex-shrink-0">
          <Icon className="w-4 h-4 text-[#537D57]" />
        </div>
        <div>
          <div className="text-white" style={{ fontSize: '13px', fontWeight: 500 }}>{title}</div>
          <div className="text-[#5A6470]" style={{ fontSize: '11px' }}>{subtitle}</div>
        </div>
      </div>
      <div className="p-5">
        {children}
      </div>
    </div>
  );
}

export function EditorPanel({ theme, onThemeChange, activeSection }: EditorPanelProps) {
  const [bgMode, setBgMode] = useState<'color' | 'image'>('color');
  const [logoUploaded, setLogoUploaded] = useState(false);

  const handleColorChange = (key: string, value: string) => {
    onThemeChange({ [key]: value });
  };

  const sectionTitle = {
    branding: 'Plano de Fundo',
    menu: 'Menu',
    player: 'Player',
    movies: 'Movies',
    catalog: 'Catalog',
    settings: 'Configurações',
  }[activeSection] || 'Personalização';

  return (
    <div className="w-[300px] bg-[#161C22] border-r border-white/[0.06] flex flex-col flex-shrink-0 overflow-hidden">
      {/* Panel Header */}
      <div className="px-5 py-4 border-b border-white/[0.05] flex-shrink-0">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-white" style={{ fontSize: '14px', fontWeight: 500 }}>{sectionTitle}</h2>
            <p className="text-[#5A6470] mt-0.5" style={{ fontSize: '11px' }}>Defina a aparência principal do seu aplicativo.</p>
          </div>
          <button className="w-7 h-7 rounded-lg flex items-center justify-center text-[#4A5562] hover:text-[#8A9099] hover:bg-[#1B2229] transition-all">
            <ChevronDown className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-thin">
        
        {/* Background Card */}
        <SectionCard title="Plano de Fundo" subtitle="Imagem ou cor de fundo" icon={Image}>
          {/* Mode Toggle */}
          <div className="flex rounded-xl overflow-hidden border border-white/[0.06] mb-4" style={{ fontSize: '12px' }}>
            <button
              onClick={() => setBgMode('color')}
              className={`flex-1 py-2 flex items-center justify-center gap-1.5 transition-all ${bgMode === 'color' ? 'bg-[#537D57] text-white' : 'text-[#5A6470] hover:text-[#8A9099]'}`}
            >
              <div className="w-3 h-3 rounded border border-current" style={{ backgroundColor: bgMode === 'color' ? 'rgba(255,255,255,0.3)' : 'transparent' }} />
              Cor sólida
            </button>
            <button
              onClick={() => setBgMode('image')}
              className={`flex-1 py-2 flex items-center justify-center gap-1.5 transition-all ${bgMode === 'image' ? 'bg-[#537D57] text-white' : 'text-[#5A6470] hover:text-[#8A9099]'}`}
            >
              <Image className="w-3 h-3" />
              Imagem
            </button>
          </div>

          {bgMode === 'image' ? (
            <label className="w-full h-20 rounded-xl border border-dashed border-white/[0.12] hover:border-[#537D57]/60 transition-colors flex flex-col items-center justify-center gap-2 cursor-pointer group">
              <Upload className="w-4 h-4 text-[#4A5562] group-hover:text-[#537D57] transition-colors" />
              <span className="text-[#4A5562] group-hover:text-[#8A9099] transition-colors" style={{ fontSize: '11px' }}>Enviar imagem</span>
              <input type="file" className="hidden" accept="image/*" />
            </label>
          ) : (
            <div className="space-y-3">
              <label className="w-full h-16 rounded-xl border border-dashed border-white/[0.10] hover:border-[#537D57]/50 transition-colors flex items-center justify-center gap-2 cursor-pointer group">
                <Upload className="w-4 h-4 text-[#4A5562] group-hover:text-[#537D57] transition-colors" />
                <span className="text-[#4A5562] group-hover:text-[#8A9099] transition-colors" style={{ fontSize: '11px' }}>Enviar imagem</span>
                <input type="file" className="hidden" accept="image/*" />
              </label>

              <div className="grid grid-cols-6 gap-1.5">
                {bgPresets.map((color) => (
                  <button
                    key={color}
                    onClick={() => onThemeChange({ backgroundColor: color })}
                    className="relative h-8 rounded-lg transition-all hover:scale-105"
                    style={{ backgroundColor: color, border: theme.backgroundColor === color ? '2px solid #537D57' : '1px solid rgba(255,255,255,0.08)' }}
                  >
                    {theme.backgroundColor === color && (
                      <Check className="w-2.5 h-2.5 text-white absolute inset-0 m-auto" />
                    )}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-[#13191F] border border-white/[0.04]">
                <div className="relative flex-shrink-0">
                  <input
                    type="color"
                    value={theme.backgroundColor}
                    onChange={(e) => onThemeChange({ backgroundColor: e.target.value })}
                    className="opacity-0 absolute inset-0 w-full h-full cursor-pointer"
                  />
                  <div className="w-7 h-7 rounded-lg border border-white/10" style={{ backgroundColor: theme.backgroundColor }} />
                </div>
                <span className="text-[#AAB3BC] font-mono flex-1" style={{ fontSize: '12px' }}>{theme.backgroundColor.toUpperCase()}</span>
                <span className="text-[#4A5562]" style={{ fontSize: '11px' }}>Hex</span>
              </div>
            </div>
          )}
        </SectionCard>

        {/* Brand Colors Card */}
        <SectionCard title="Cores da Marca" subtitle="Personalize a identidade visual do app." icon={Palette}>
          <div className="space-y-1.5">
            <ColorRow label="Cor principal" colorKey="primaryColor" value={theme.primaryColor} onChange={handleColorChange} />
            <ColorRow label="Cor secundária" colorKey="secondaryColor" value={theme.secondaryColor} onChange={handleColorChange} />
            <ColorRow label="Cor do destaque" colorKey="accentColor" value={theme.accentColor} onChange={handleColorChange} />
            <ColorRow label="Cor do texto" colorKey="textColor" value={theme.textColor} onChange={handleColorChange} />
          </div>
        </SectionCard>

        {/* Logo Card */}
        <SectionCard title="Logo e Ícone" subtitle="Identidade visual da marca" icon={Layers}>
          <div className="space-y-2">
            <label className="block cursor-pointer">
              <div className={`w-full h-16 rounded-xl border border-dashed transition-all flex items-center justify-center gap-2 group ${logoUploaded ? 'border-[#537D57]/50 bg-[#537D57]/5' : 'border-white/[0.10] hover:border-[#537D57]/50'}`}>
                {logoUploaded
                  ? <><Check className="w-4 h-4 text-[#537D57]" /><span className="text-[#537D57]" style={{ fontSize: '11px' }}>logo-brand.svg</span></>
                  : <><Upload className="w-4 h-4 text-[#4A5562] group-hover:text-[#537D57] transition-colors" /><span className="text-[#4A5562] group-hover:text-[#8A9099] transition-colors" style={{ fontSize: '11px' }}>Upload Logo</span></>
                }
              </div>
              <input type="file" className="hidden" accept="image/*,.svg" onChange={() => setLogoUploaded(true)} />
            </label>
            <label className="block cursor-pointer">
              <div className="w-full h-16 rounded-xl border border-dashed border-white/[0.10] hover:border-[#537D57]/50 transition-all flex items-center justify-center gap-2 group">
                <Upload className="w-4 h-4 text-[#4A5562] group-hover:text-[#537D57] transition-colors" />
                <span className="text-[#4A5562] group-hover:text-[#8A9099] transition-colors" style={{ fontSize: '11px' }}>Upload Ícone App</span>
              </div>
              <input type="file" className="hidden" accept="image/*,.svg" />
            </label>
          </div>
        </SectionCard>

        {/* Visual Style Card */}
        <SectionCard title="Estilo Visual" subtitle="Ajustes avançados de aparência" icon={Layers}>
          <div className="space-y-5">
            <SliderRow label="Border Radius" value={theme.borderRadius} min={0} max={24} unit="px" onChange={(v) => onThemeChange({ borderRadius: v })} />
            <SliderRow label="Intensidade de Sombra" value={theme.shadowIntensity} min={0} max={100} unit="%" onChange={(v) => onThemeChange({ shadowIntensity: v })} />
            <SliderRow label="Transparência" value={theme.transparency} min={0} max={80} unit="%" onChange={(v) => onThemeChange({ transparency: v })} />

            <div>
              <div className="text-[#8A9099] mb-2" style={{ fontSize: '12px' }}>Estilo do Menu</div>
              <div className="grid grid-cols-2 gap-2">
                {['Moderno', 'Clássico'].map((style) => (
                  <button
                    key={style}
                    onClick={() => onThemeChange({ menuStyle: style.toLowerCase() })}
                    className={`py-2 rounded-xl text-center transition-all ${theme.menuStyle === style.toLowerCase() ? 'bg-[#537D57] text-white' : 'bg-[#13191F] text-[#5A6470] hover:text-[#8A9099] border border-white/[0.05]'}`}
                    style={{ fontSize: '12px' }}
                  >
                    {style}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </SectionCard>
      </div>

      {/* Actions Footer */}
      <div className="p-4 border-t border-white/[0.05] flex-shrink-0 space-y-2">
        <div className="grid grid-cols-2 gap-2">
          <button className="flex items-center justify-center gap-1.5 py-2 rounded-xl bg-[#1B2229] hover:bg-[#222B33] text-[#8A9099] hover:text-[#AAB3BC] transition-all border border-white/[0.05]" style={{ fontSize: '12px' }}>
            <Copy className="w-3.5 h-3.5" />
            Duplicar
          </button>
          <button className="flex items-center justify-center gap-1.5 py-2 rounded-xl bg-[#1B2229] hover:bg-[#222B33] text-[#8A9099] hover:text-[#AAB3BC] transition-all border border-white/[0.05]" style={{ fontSize: '12px' }}>
            <RotateCcw className="w-3.5 h-3.5" />
            Resetar
          </button>
        </div>
        <button className="w-full py-2.5 rounded-xl bg-[#537D57] hover:bg-[#5E8A62] text-white flex items-center justify-center gap-2 transition-all shadow-lg shadow-[#537D57]/20" style={{ fontSize: '13px', fontWeight: 500 }}>
          <Rocket className="w-4 h-4" />
          Publicar tema
        </button>
      </div>
    </div>
  );
}