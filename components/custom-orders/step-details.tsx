"use client";

const sizeOptions = ["Pequeno (~5cm)", "Médio (~10cm)", "Grande (~15cm)"];

type StepDetailsProps = {
  projectName: string;
  size: string;
  notes: string;
  onChange: (patch: { projectName?: string; size?: string; notes?: string }) => void;
};

export function StepDetails({
  projectName,
  size,
  notes,
  onChange,
}: StepDetailsProps) {
  return (
    <div className="card p-6">
      <h2 className="text-headline-md text-primary mb-6">3. Detalhes do Projeto</h2>
      <div className="space-y-4">
        <div>
          <label
            htmlFor="project-name"
            className="text-label-sm text-on-surface-variant mb-1 block font-semibold"
          >
            Nome do Projeto
          </label>
          <input
            id="project-name"
            type="text"
            placeholder="Ex: Monstrinho do João"
            value={projectName}
            onChange={(e) => onChange({ projectName: e.target.value })}
            className="bg-surface-container-lowest border-grid-line focus:border-primary focus:ring-primary w-full rounded-lg border px-4 py-2 text-body-md outline-none transition-all focus:ring-1"
          />
        </div>
        <div>
          <label
            htmlFor="project-size"
            className="text-label-sm text-on-surface-variant mb-1 block font-semibold"
          >
            Tamanho Aproximado
          </label>
          <select
            id="project-size"
            value={size}
            onChange={(e) => onChange({ size: e.target.value })}
            className="bg-surface-container-lowest border-grid-line focus:border-primary focus:ring-primary w-full rounded-lg border px-4 py-2 text-body-md text-on-surface outline-none transition-all focus:ring-1"
          >
            {sizeOptions.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label
            htmlFor="project-notes"
            className="text-label-sm text-on-surface-variant mb-1 block font-semibold"
          >
            Observações Adicionais (Opcional)
          </label>
          <textarea
            id="project-notes"
            placeholder="Conte-nos detalhes importantes sobre o desenho..."
            value={notes}
            onChange={(e) => onChange({ notes: e.target.value })}
            rows={4}
            className="bg-surface-container-lowest border-grid-line focus:border-primary focus:ring-primary min-h-[100px] w-full rounded-lg border px-4 py-2 text-body-md outline-none transition-all focus:ring-1"
          />
        </div>
      </div>
    </div>
  );
}
