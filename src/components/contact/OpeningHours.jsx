import { PUB } from "../../lib/pub";
import SplitHeading from "./SplitHeading";

function OpeningHours() {
  return (
    <section
      aria-labelledby="oeffnungszeiten-titel"
      className="flex flex-col gap-6"
    >
      <SplitHeading
        id="oeffnungszeiten-titel"
        white="Unsere"
        accent="Öffnungszeiten."
      />

      <div className="grid gap-6 sm:grid-cols-2">
        {PUB.openingHours.map(({ days, bar, kitchen }) => (
          <div
            key={days}
            className="border border-brand/30 bg-coal/85 p-6 backdrop-blur-sm sm:p-8"
          >
            <h3 className="mb-5 border-b border-white/10 pb-4 font-oswald text-xl font-semibold uppercase tracking-wide text-brand">
              {days}
            </h3>

            <div className="flex flex-col gap-4 font-montserrat text-sm">
              <div className="flex items-center justify-between gap-4">
                <span className="text-white/70">Bar</span>
                <span className="font-semibold text-white">{bar}</span>
              </div>

              <div className="flex items-center justify-between gap-4">
                <span className="text-white/70">Küche</span>
                <span className="font-semibold text-white">{kitchen}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default OpeningHours;
