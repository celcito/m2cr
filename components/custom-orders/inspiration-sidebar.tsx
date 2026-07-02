import Image from "next/image";

const processSteps = [
  "Analisamos a topologia do seu desenho bidimensional.",
  "Extrudamos e otimizamos a malha 3D para garantir resistência estrutural.",
  "Imprimimos com precisão em resina ou PLA amigável ao meio ambiente.",
];

export function InspirationSidebar() {
  return (
    <>
      <div className="card overflow-hidden">
        <div className="relative h-48 w-full">
          <Image
            src="/images/custom-orders/inspiration.jpg"
            alt="Cortador 3D no formato de um desenho infantil de dinossauro, ao lado do desenho original em crayon sobre bancada branca."
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 40vw"
          />
        </div>
        <div className="p-6">
          <h3 className="text-headline-md text-primary mb-2 flex items-center gap-2">
            <span className="material-symbols-outlined text-secondary">
              lightbulb
            </span>
            Inspiração
          </h3>
          <p className="text-body-md text-on-surface-variant mb-4 text-pretty">
            Veja como os desenhos se transformam! Nossos cortadores são feitos
            com material seguro para alimentos, perfeitos para criar memórias na
            cozinha.
          </p>
          <div className="flex flex-wrap gap-2">
            <span className="chip chip-secondary-fixed">#CulináriaCriativa</span>
            <span className="chip chip-tertiary-fixed">#EducaçãoInfantil</span>
          </div>
        </div>
      </div>

      <div className="bg-surface-soft border-grid-line relative overflow-hidden rounded-xl border p-6">
        <div className="absolute right-0 bottom-0 opacity-10" aria-hidden="true">
          <span className="material-symbols-outlined text-primary text-[120px]">
            precision_manufacturing
          </span>
        </div>
        <h3 className="text-body-lg text-primary relative z-10 mb-4 font-semibold">
          Como funciona o processo matemático?
        </h3>
        <ol className="relative z-10 space-y-4">
          {processSteps.map((step, i) => (
            <li key={i} className="flex items-start gap-3">
              <div className="bg-primary-fixed text-on-primary-fixed flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-label-sm font-semibold">
                {i + 1}
              </div>
              <p className="text-body-md text-on-surface-variant text-pretty">
                {step}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}
