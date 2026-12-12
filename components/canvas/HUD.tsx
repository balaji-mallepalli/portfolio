'use client';

import { useTrackStore } from '@/lib/store/useTrackStore';
import { useUIStore } from '@/lib/store/useUIStore';
import { getSectorName } from '@/lib/track/sectors';
import { SectorTag } from '@/components/ui/Section';
import { SECTORS } from '@/lib/constants';
import { cn } from '@/lib/utils';

/** Lap position: current sector and one segment per section, like the sector strip on a timing screen. */
export function HUD() {
  const currentSector = useTrackStore((s) => s.currentSector);
  const isMobile = useUIStore((s) => s.isMobile);
  const reducedMotion = useUIStore((s) => s.reducedMotion);
  const showHUD = useUIStore((s) => s.showHUD);

  // Hidden on the last section, where it would sit over the contact form's button.
  const onLastSector = currentSector === SECTORS[SECTORS.length - 1].id;
  if (isMobile || reducedMotion || !showHUD || onLastSector) return null;

  return (
    <div className="hud-overlay" aria-hidden="true">
      <div className="fixed bottom-4 left-1/2 z-20 flex h-10 -translate-x-1/2 items-center gap-4 rounded-control border border-line bg-pit/90 pl-2 pr-4 backdrop-blur-md">
        <SectorTag id={currentSector} />
        <span className="w-20 text-caption text-fg">{getSectorName(currentSector)}</span>
        <div className="flex items-center gap-1">
          {SECTORS.map(({ id }) => (
            <span
              key={id}
              className={cn(
                'h-1 w-5 rounded-[1px] transition-colors duration-enter ease-out',
                id === currentSector ? 'bg-livery' : id < currentSector ? 'bg-fg-2' : 'bg-raised'
              )}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
