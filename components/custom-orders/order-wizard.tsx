"use client";

import { useState } from "react";
import { toast } from "sonner";
import { StepType, type ProjectType } from "./step-type";
import { StepUpload } from "./step-upload";
import { StepDetails } from "./step-details";
import { InspirationSidebar } from "./inspiration-sidebar";

const steps = [
  { id: 1, title: "Tipo" },
  { id: 2, title: "Envio" },
  { id: 3, title: "Detalhes" },
] as const;

export type OrderFormState = {
  type: ProjectType;
  file: File | null;
  filePreview: string | null;
  projectName: string;
  size: string;
  notes: string;
};

const initialState: OrderFormState = {
  type: "toy",
  file: null,
  filePreview: null,
  projectName: "",
  size: "Médio (~10cm)",
  notes: "",
};

export function OrderWizard() {
  const [step, setStep] = useState(1);
  const [state, setState] = useState<OrderFormState>(initialState);
  const [submitting, setSubmitting] = useState(false);

  const update = (patch: Partial<OrderFormState>) =>
    setState((s) => ({ ...s, ...patch }));

  const canAdvance = (): boolean => {
    if (step === 1) return !!state.type;
    if (step === 2) return true;
    if (step === 3) return state.projectName.trim().length > 0;
    return true;
  };

  const next = () => {
    if (canAdvance() && step < 3) setStep(step + 1);
  };
  const back = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = async () => {
    if (!canAdvance()) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/custom-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: state.type,
          projectName: state.projectName,
          size: state.size,
          notes: state.notes,
          hasFile: !!state.file,
        }),
      });
      const json = await res.json();
      if (json.ok) {
        toast.success("Pedido enviado! Entraremos em contato em até 24h.");
        setState(initialState);
        setStep(1);
      } else {
        toast.error(json.error ?? "Erro ao enviar pedido");
      }
    } catch {
      toast.error("Erro de rede. Tente novamente.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container-site pt-28 pb-20">
      <div className="mx-auto mb-12 max-w-2xl text-center">
        <h1 className="text-headline-lg-mobile md:text-headline-lg text-primary mb-4 text-balance">
          Crie seu Próprio Brinquedo ou Cortador
        </h1>
        <p className="text-body-lg text-on-surface-variant text-pretty">
          Transforme os desenhos dos seus filhos ou suas ideias de culinária em
          objetos 3D reais. Uma ferramenta criativa perfeita para pais e
          educadores.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-gutter lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          <div className="bg-surface-container-lowest mb-2 flex items-center justify-between rounded-xl p-2">
            {steps.map((s) => (
              <div
                key={s.id}
                className={`flex flex-1 items-center gap-2 rounded-lg px-4 py-2 text-label-md transition-colors ${
                  s.id === step
                    ? "bg-primary text-on-primary"
                    : s.id < step
                      ? "text-primary"
                      : "text-on-surface-variant"
                }`}
              >
                <span className="font-bold">{s.id}</span>
                <span className="hidden sm:inline">{s.title}</span>
              </div>
            ))}
          </div>

          {step === 1 && (
            <StepType
              value={state.type}
              onChange={(type) => update({ type })}
            />
          )}
          {step === 2 && (
            <StepUpload
              file={state.file}
              preview={state.filePreview}
              onChange={(file, preview) =>
                update({ file, filePreview: preview })
              }
            />
          )}
          {step === 3 && (
            <StepDetails
              projectName={state.projectName}
              size={state.size}
              notes={state.notes}
              onChange={update}
            />
          )}

          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={back}
              disabled={step === 1}
              className="btn btn-ghost"
            >
              <span className="material-symbols-outlined text-base">arrow_back</span>
              Voltar
            </button>
            {step < 3 ? (
              <button
                type="button"
                onClick={next}
                disabled={!canAdvance()}
                className="btn btn-primary"
              >
                Próximo
                <span className="material-symbols-outlined text-base">
                  arrow_forward
                </span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                disabled={!canAdvance() || submitting}
                className="btn btn-primary brand-glow-hover"
              >
                {submitting ? "Enviando..." : "Finalizar e Solicitar Orçamento"}
                <span className="material-symbols-outlined text-base">
                  arrow_forward
                </span>
              </button>
            )}
          </div>
        </div>

        <div className="space-y-6 lg:col-span-5">
          <InspirationSidebar />
        </div>
      </div>
    </div>
  );
}
