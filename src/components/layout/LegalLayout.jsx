import PageMeta from "../ui/PageMeta";
import PageHero from "./PageHero";
import WoodBackdrop from "./WoodBackdrop";

function LegalLayout({ title, children }) {
  return (
    <div className="relative isolate">
      <PageMeta title={title} description={`${title} – Burger Pub München`} />

      <WoodBackdrop />
      <PageHero accent={title.toUpperCase()} />

      <div className="mx-auto max-w-5xl px-5 pb-24 sm:px-8">
        <article className="flex flex-col gap-8 border border-white/10 bg-coal/85 p-6 font-montserrat text-sm leading-relaxed text-white/80 backdrop-blur-sm sm:p-12 sm:text-base">
          {children}
        </article>
      </div>
    </div>
  );
}

export default LegalLayout;
