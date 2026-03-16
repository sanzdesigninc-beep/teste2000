import { Play, Info, Search, Home, Film, Tv, Bookmark, Bell, Settings, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';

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

interface PreviewPanelProps {
  theme: ThemeConfig;
}

const heroImage = 'https://images.unsplash.com/photo-1574563809440-e1768809ff10?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvY2VhbiUyMHdhdmVzJTIwY2luZW1hdGljJTIwbW9hbmElMjBmYW50YXN5fGVufDF8fHx8MTc3MzQxMDU0M3ww&ixlib=rb-4.1.0&q=80&w=1080';

const continueWatching = [
  { title: 'Alien', image: 'https://images.unsplash.com/photo-1576157873436-2635b5f6c1d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2ktZmklMjBzcGFjZSUyMGFjdGlvbiUyMG1vdmllJTIwY2luZW1hdGljfGVufDF8fHx8MTc3MzQxMDU0M3ww&ixlib=rb-4.1.0&q=80&w=400', progress: 65 },
  { title: 'Dark Shadows', image: 'https://images.unsplash.com/photo-1634826831087-24d042ea76fd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0aHJpbGxlciUyMGRhcmslMjBmaWxtJTIwbm9pciUyMG1vdmllJTIwc2NlbmV8ZW58MXx8fHwxNzczNDEwNTQ2fDA&ixlib=rb-4.1.0&q=80&w=400', progress: 40 },
  { title: 'Late Night Devil', image: 'https://images.unsplash.com/photo-1766878777970-8c7adb08a211?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3Jyb3IlMjBteXN0ZXJ5JTIwZGFyayUyMGRyYW1hdGljJTIwbW92aWV8ZW58MXx8fHwxNzczNDEwNTQ3fDA&ixlib=rb-4.1.0&q=80&w=400', progress: 20 },
  { title: 'Operação Day One', image: 'https://images.unsplash.com/photo-1637594439811-f2564dd35b13?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXIlMjBtaWxpdGFyeSUyMGFjdGlvbiUyMGJsb2NrYnVzdGVyJTIwZmlsbXxlbnwxfHx8fDE3NzM0MTA1NDl8MA&ixlib=rb-4.1.0&q=80&w=400', progress: 80 },
];

const myList = [
  { title: 'Epic Journey', image: 'https://images.unsplash.com/photo-1606119232146-038bc751a13b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZHZlbnR1cmUlMjBlcGljJTIwbGFuZHNjYXBlJTIwZmlsbSUyMGNpbmVtYXRpY3xlbnwxfHx8fDE3NzM0MTA1NDZ8MA&ixlib=rb-4.1.0&q=80&w=400' },
  { title: 'Dragon Realm', image: 'https://images.unsplash.com/photo-1760256993941-ec41ccc6e376?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW50YXN5JTIwZHJhZ29uJTIwZXBpYyUyMGJhdHRsZSUyMGNpbmVtYXxlbnwxfHx8fDE3NzM0MTA1NTB8MA&ixlib=rb-4.1.0&q=80&w=400' },
  { title: 'Operação Day One', image: 'https://images.unsplash.com/photo-1637594439811-f2564dd35b13?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXIlMjBtaWxpdGFyeSUyMGFjdGlvbiUyMGJsb2NrYnVzdGVyJTIwZmlsbXxlbnwxfHx8fDE3NzM0MTA1NDl8MA&ixlib=rb-4.1.0&q=80&w=400' },
];

function hexToRgb(hex: string): string {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!result) return '0, 0, 0';
  return `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`;
}

export function PreviewPanel({ theme }: PreviewPanelProps) {
  const [viewMode, setViewMode] = useState<'desktop' | 'mobile'>('desktop');
  const opacity = (100 - theme.transparency) / 100;
  const r = theme.borderRadius;

  const appSidebarBg = `rgba(${hexToRgb(theme.backgroundColor)}, ${Math.max(0.85, opacity)})`;
  const borderC = `rgba(255,255,255,0.07)`;

  return (
    <div className="flex-1 bg-[#0F1115] flex flex-col overflow-hidden">
      {/* Preview Header */}
      <div className="flex items-center justify-between px-6 py-3 border-b border-white/[0.05] flex-shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-[#537D57]" />
          <span className="text-[#AAB3BC]" style={{ fontSize: '13px' }}>Preview em tempo real</span>
          <span className="px-2 py-0.5 rounded-full bg-[#1B2229] text-[#5A6470] border border-white/[0.05]" style={{ fontSize: '10px' }}>LIVE</span>
        </div>
        <div className="flex gap-1 p-1 rounded-xl bg-[#1B2229] border border-white/[0.05]">
          {(['desktop', 'mobile'] as const).map((mode) => (
            <button
              key={mode}
              onClick={() => setViewMode(mode)}
              className={`px-3 py-1 rounded-lg transition-all capitalize ${viewMode === mode ? 'bg-[#13191F] text-white shadow-sm' : 'text-[#4A5562] hover:text-[#8A9099]'}`}
              style={{ fontSize: '12px' }}
            >
              {mode === 'desktop' ? 'Desktop' : 'Mobile'}
            </button>
          ))}
        </div>
      </div>

      {/* Preview Area */}
      <div className="flex-1 overflow-auto flex items-start justify-center p-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={viewMode}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.25 }}
            className={viewMode === 'mobile' ? 'w-[360px]' : 'w-full max-w-[960px]'}
          >
            {/* Browser / Device Frame */}
            <div
              className="rounded-2xl overflow-hidden"
              style={{
                boxShadow: `0 32px 64px rgba(0,0,0,${0.4 + theme.shadowIntensity / 200}), 0 0 0 1px rgba(255,255,255,0.06)`,
              }}
            >
              {/* Browser Chrome Bar */}
              <div className="bg-[#1B2229] px-4 py-3 flex items-center gap-3 border-b border-white/[0.05]">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-[#FF5F57]" />
                  <div className="w-3 h-3 rounded-full bg-[#FEBC2E]" />
                  <div className="w-3 h-3 rounded-full bg-[#28C840]" />
                </div>
                <div className="flex-1 bg-[#13191F] rounded-lg px-4 py-1.5 flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full border border-white/20 flex-shrink-0" />
                  <span className="text-[#4A5562]" style={{ fontSize: '11px' }}>app.streamify.io</span>
                </div>
              </div>

              {/* App Content */}
              <motion.div
                className="flex overflow-hidden"
                style={{
                  backgroundColor: theme.backgroundColor,
                  height: viewMode === 'mobile' ? '680px' : '620px',
                }}
                animate={{ backgroundColor: theme.backgroundColor }}
                transition={{ duration: 0.4 }}
              >
                {/* App Sidebar */}
                <motion.div
                  className="flex flex-col items-center py-4 gap-1 border-r flex-shrink-0"
                  style={{
                    width: viewMode === 'mobile' ? '52px' : '60px',
                    backgroundColor: appSidebarBg,
                    borderColor: borderC,
                  }}
                  animate={{ backgroundColor: appSidebarBg }}
                  transition={{ duration: 0.4 }}
                >
                  {/* Logo */}
                  <div
                    className="w-8 h-8 flex items-center justify-center mb-3 flex-shrink-0"
                    style={{ backgroundColor: theme.primaryColor, borderRadius: `${r}px` }}
                  >
                    <Play className="w-4 h-4" style={{ color: theme.textColor }} fill={theme.textColor} />
                  </div>

                  {/* Nav Icons */}
                  {[
                    { Icon: Home, active: true },
                    { Icon: Search, active: false },
                    { Icon: Film, active: false },
                    { Icon: Tv, active: false },
                    { Icon: Bookmark, active: false },
                  ].map(({ Icon, active }, i) => (
                    <motion.div
                      key={i}
                      className="w-9 h-9 rounded-xl flex items-center justify-center cursor-pointer transition-all"
                      style={{
                        backgroundColor: active ? theme.primaryColor : 'transparent',
                        color: active ? theme.textColor : `rgba(${hexToRgb(theme.textColor)}, 0.35)`,
                        borderRadius: `${Math.min(r, 12)}px`,
                      }}
                      animate={{ backgroundColor: active ? theme.primaryColor : 'transparent' }}
                      transition={{ duration: 0.3 }}
                    >
                      <Icon className="w-4 h-4" />
                    </motion.div>
                  ))}

                  <div className="flex-1" />

                  <div className="w-6 h-px mb-2" style={{ backgroundColor: borderC }} />

                  {[Bell, Settings].map((Icon, i) => (
                    <div key={i} className="w-9 h-9 rounded-xl flex items-center justify-center cursor-pointer" style={{ color: `rgba(${hexToRgb(theme.textColor)}, 0.25)` }}>
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                  ))}

                  {/* User Avatar */}
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center mt-1 flex-shrink-0"
                    style={{ backgroundColor: `rgba(${hexToRgb(theme.accentColor)}, 0.25)`, color: theme.accentColor, fontSize: '9px' }}
                  >
                    JD
                  </div>
                </motion.div>

                {/* Main Content */}
                <div className="flex-1 overflow-y-auto" style={{ scrollbarWidth: 'none' }}>
                  {/* Hero Banner */}
                  <motion.div
                    className="relative overflow-hidden flex-shrink-0"
                    style={{ height: viewMode === 'mobile' ? '280px' : '340px' }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6 }}
                  >
                    <img
                      src={heroImage}
                      alt="Hero"
                      className="w-full h-full object-cover"
                    />
                    {/* Gradient overlay */}
                    <div
                      className="absolute inset-0"
                      style={{
                        background: `linear-gradient(to right, ${theme.backgroundColor} 0%, rgba(${hexToRgb(theme.backgroundColor)}, 0.7) 50%, transparent 100%), linear-gradient(to top, ${theme.backgroundColor} 0%, transparent 60%)`,
                      }}
                    />

                    {/* Top bar */}
                    <div className="absolute top-0 left-0 right-0 flex items-center justify-between px-5 pt-3">
                      <span style={{ color: `rgba(${hexToRgb(theme.textColor)}, 0.5)`, fontSize: '10px' }}></span>
                      <div className="flex items-center gap-2">
                        <Bell className="w-4 h-4" style={{ color: `rgba(${hexToRgb(theme.textColor)}, 0.5)` }} />
                        <div className="w-6 h-6 rounded-full" style={{ backgroundColor: `rgba(${hexToRgb(theme.accentColor)}, 0.3)`, fontSize: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: theme.accentColor }}>
                          JD
                        </div>
                      </div>
                    </div>

                    {/* Hero Content */}
                    <div className="absolute bottom-0 left-0 right-0 px-5 pb-5">
                      {/* Movie Title - Disney Moana style */}
                      <motion.div
                        initial={{ y: 12, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                      >
                        <div className="mb-1" style={{ color: theme.accentColor, fontSize: '10px', letterSpacing: '0.1em', opacity: 0.8 }}>DISNEY</div>
                        <h1 style={{ color: theme.textColor, fontSize: viewMode === 'mobile' ? '28px' : '38px', fontWeight: 700, lineHeight: 1.1, marginBottom: '8px', textShadow: '0 2px 20px rgba(0,0,0,0.5)' }}>
                          Moana 2
                        </h1>

                        {/* Metadata */}
                        <div className="flex items-center gap-2.5 mb-2.5 flex-wrap" style={{ color: `rgba(${hexToRgb(theme.textColor)}, 0.7)`, fontSize: '11px' }}>
                          <span>2024</span>
                          <div className="w-1 h-1 rounded-full opacity-40" style={{ backgroundColor: theme.textColor }} />
                          <span
                            className="px-1.5 py-0.5 rounded"
                            style={{ border: `1px solid rgba(${hexToRgb(theme.textColor)}, 0.3)`, fontSize: '10px' }}
                          >14+</span>
                          <div className="flex items-center gap-1">
                            <div
                              className="px-1.5 py-0.5 rounded"
                              style={{ backgroundColor: `rgba(${hexToRgb(theme.primaryColor)}, 0.4)`, fontSize: '9px', color: theme.accentColor }}
                            >HD</div>
                          </div>
                          <span>1h 35m</span>
                        </div>

                        {/* Description */}
                        <p
                          className="mb-4"
                          style={{
                            color: `rgba(${hexToRgb(theme.textColor)}, 0.65)`,
                            fontSize: '11px',
                            lineHeight: 1.55,
                            maxWidth: viewMode === 'mobile' ? '100%' : '360px',
                            display: '-webkit-box',
                            WebkitLineClamp: 3,
                            WebkitBoxOrient: 'vertical',
                            overflow: 'hidden',
                          }}
                        >
                          A 13 year-old girl experiences an unforgettable seaside summer on the Italian Riviera filled with gelato, pasta and endless scooter rides...
                        </p>

                        {/* Action Buttons */}
                        <div className="flex items-center gap-2.5">
                          <motion.button
                            className="flex items-center gap-1.5 px-4 py-2 transition-all"
                            style={{
                              backgroundColor: theme.primaryColor,
                              color: theme.textColor,
                              borderRadius: `${Math.min(r, 10)}px`,
                              fontSize: '12px',
                              fontWeight: 500,
                            }}
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                          >
                            <Play className="w-3.5 h-3.5" fill={theme.textColor} />
                            Assistir
                          </motion.button>
                          <motion.button
                            className="flex items-center gap-1.5 px-4 py-2 transition-all"
                            style={{
                              backgroundColor: `rgba(${hexToRgb(theme.textColor)}, 0.1)`,
                              color: theme.textColor,
                              borderRadius: `${Math.min(r, 10)}px`,
                              border: `1px solid rgba(${hexToRgb(theme.textColor)}, 0.15)`,
                              fontSize: '12px',
                            }}
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                          >
                            <Info className="w-3.5 h-3.5" />
                            Mais informações
                          </motion.button>
                        </div>
                      </motion.div>
                    </div>
                  </motion.div>

                  {/* Content rows */}
                  <div className="px-5 pb-6 space-y-5">
                    {/* Continue Watching */}
                    <div>
                      <div className="flex items-center justify-between mb-2.5">
                        <span style={{ color: theme.textColor, fontSize: '13px', fontWeight: 500 }}>Continue assistindo</span>
                        <div className="flex items-center gap-0.5" style={{ color: theme.accentColor, fontSize: '10px' }}>
                          Ver tudo <ChevronRight className="w-3 h-3" />
                        </div>
                      </div>
                      <div className="grid grid-cols-4 gap-2">
                        {continueWatching.map((movie, i) => (
                          <motion.div
                            key={movie.title}
                            className="group cursor-pointer"
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3, delay: i * 0.05 }}
                            whileHover={{ scale: 1.04 }}
                          >
                            <div
                              className="relative aspect-video overflow-hidden"
                              style={{
                                borderRadius: `${Math.min(r, 8)}px`,
                                boxShadow: `0 4px 12px rgba(0,0,0,${theme.shadowIntensity / 120})`,
                              }}
                            >
                              <img src={movie.image} alt={movie.title} className="w-full h-full object-cover" />
                              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity" style={{ backgroundColor: 'rgba(0,0,0,0.4)' }}>
                                <Play className="w-5 h-5" style={{ color: theme.accentColor }} fill={theme.accentColor} />
                              </div>
                              {/* Progress bar */}
                              <div className="absolute bottom-0 left-0 right-0 h-0.5" style={{ backgroundColor: 'rgba(255,255,255,0.1)' }}>
                                <div className="h-full" style={{ width: `${movie.progress}%`, backgroundColor: theme.accentColor }} />
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    {/* My List */}
                    <div>
                      <div className="flex items-center justify-between mb-2.5">
                        <span style={{ color: theme.textColor, fontSize: '13px', fontWeight: 500 }}>Minha Lista</span>
                        <div className="flex items-center gap-0.5" style={{ color: theme.accentColor, fontSize: '10px' }}>
                          Ver tudo <ChevronRight className="w-3 h-3" />
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        {myList.map((movie, i) => (
                          <motion.div
                            key={movie.title}
                            className="group cursor-pointer"
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3, delay: i * 0.06 }}
                            whileHover={{ scale: 1.04 }}
                          >
                            <div
                              className="relative aspect-video overflow-hidden"
                              style={{
                                borderRadius: `${Math.min(r, 8)}px`,
                                boxShadow: `0 4px 12px rgba(0,0,0,${theme.shadowIntensity / 120})`,
                              }}
                            >
                              <img src={movie.image} alt={movie.title} className="w-full h-full object-cover" />
                              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity" style={{ backgroundColor: 'rgba(0,0,0,0.4)' }}>
                                <Play className="w-5 h-5" style={{ color: theme.accentColor }} fill={theme.accentColor} />
                              </div>
                              {/* Title overlay */}
                              <div className="absolute bottom-0 left-0 right-0 px-2 py-1.5" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.7), transparent)' }}>
                                <span className="text-white truncate block" style={{ fontSize: '9px' }}>{movie.title}</span>
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Frame caption */}
            <div className="flex items-center justify-center mt-3 gap-3">
              <div className="h-px flex-1 bg-white/[0.04]" />
              <span className="text-[#3A4249]" style={{ fontSize: '10px' }}>Preview ao vivo · Todas as alterações são refletidas instantaneamente</span>
              <div className="h-px flex-1 bg-white/[0.04]" />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}