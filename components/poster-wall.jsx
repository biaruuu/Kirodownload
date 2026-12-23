import { Cat } from '@/components/logo';

// The moving wall from the app's sign-in screen, drawn with plain colour tiles (no show artwork).
const TONES = [
  'from-[#3D8BFF] to-[#0B2A66]',
  'from-[#1B1C22] to-[#0B0B0E]',
  'from-[#6FAAFF] to-[#1D4FB8]',
  'from-[#14315F] to-[#060D1C]',
  'from-[#2A2C35] to-[#111216]',
];

export function PosterWall() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute -inset-x-16 -inset-y-32 grid -rotate-6 grid-cols-3 gap-3 opacity-45 sm:grid-cols-5 lg:grid-cols-7">
        {Array.from({ length: 7 }, (_, col) => (
          <div key={col} className={col > 4 ? 'hidden lg:block' : col > 2 ? 'hidden sm:block' : ''}>
            <div
              className="animate-drift"
              style={{ animationDirection: col % 2 ? 'reverse' : 'normal', animationDuration: `${36 + (col % 3) * 8}s` }}
            >
              {Array.from({ length: 12 }, (_, i) => (
                <div key={i} className="pb-3">
                  <div className={`grid aspect-[2/3] place-items-center rounded-md bg-gradient-to-b ${TONES[(col * 2 + (i % 6)) % TONES.length]}`}>
                    <Cat className="w-1/3 text-white/15" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black" />
    </div>
  );
}
