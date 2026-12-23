import { Cat } from '@/components/logo';

// The moving wall from the app's sign-in screen: tilted columns sliding past each other.
const PER_COLUMN = 6;

function Tile({ poster }) {
  return (
    <div className="pb-2 sm:pb-3">
      <div className="relative aspect-[2/3] overflow-hidden rounded-md bg-secondary">
        {poster ? (
          <>
            <img src={poster.art} alt="" loading="lazy" decoding="async" className="size-full object-cover" />
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/90 to-transparent" />
            <img src={poster.logo} alt="" loading="lazy" decoding="async"
              className="absolute inset-x-[7%] bottom-[5%] h-[26%] w-[86%] object-contain object-bottom" />
          </>
        ) : (
          <div className="grid size-full place-items-center bg-gradient-to-b from-[#14315F] to-[#060D1C]">
            <Cat className="w-1/3 text-white/15" />
          </div>
        )}
      </div>
    </div>
  );
}

export function PosterWall({ posters = [] }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute -inset-x-10 -inset-y-20 grid -rotate-[10deg] grid-cols-5 items-start gap-2 sm:grid-cols-7 sm:gap-3 lg:grid-cols-9">
        {Array.from({ length: 9 }, (_, col) => {
          const column = Array.from({ length: PER_COLUMN }, (_, i) =>
            posters.length ? posters[(i + col * 5) % posters.length] : null);
          return (
            <div key={col} className={col > 6 ? 'hidden lg:block' : col > 4 ? 'hidden sm:block' : ''}>
              {/* Two copies, so sliding by half loops without a seam. */}
              <div className="animate-drift"
                style={{ animationDirection: col % 2 ? 'reverse' : 'normal', animationDuration: `${34 + (col % 3) * 8}s` }}>
                {[...column, ...column].map((poster, i) => <Tile key={i} poster={poster} />)}
              </div>
            </div>
          );
        })}
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/10 to-black" />
    </div>
  );
}
