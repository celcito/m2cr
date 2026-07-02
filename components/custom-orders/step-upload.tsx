"use client";

import { useRef } from "react";
import Image from "next/image";

type StepUploadProps = {
  file: File | null;
  preview: string | null;
  onChange: (file: File | null, preview: string | null) => void;
};

export function StepUpload({ file, preview, onChange }: StepUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (f: File | null) => {
    if (!f) {
      onChange(null, null);
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => onChange(f, e.target?.result as string);
    reader.readAsDataURL(f);
  };

  return (
    <div className="card p-6">
      <h2 className="text-headline-md text-primary mb-6">
        2. Envie o Desenho ou Escolha um Tema
      </h2>
      <div
        onDragOver={(e) => {
          e.preventDefault();
          e.currentTarget.classList.add("border-primary");
        }}
        onDragLeave={(e) => e.currentTarget.classList.remove("border-primary")}
        onDrop={(e) => {
          e.preventDefault();
          e.currentTarget.classList.remove("border-primary");
          const f = e.dataTransfer.files[0];
          if (f) handleFile(f);
        }}
        onClick={() => inputRef.current?.click()}
        className="border-grid-line hover:border-primary bg-surface-soft group flex cursor-pointer flex-col items-center rounded-xl border-2 border-dashed p-8 text-center transition-colors"
      >
        {preview ? (
          <div className="relative mb-4 h-48 w-full">
            <Image
              src={preview}
              alt="Pré-visualização do desenho enviado"
              fill
              className="rounded-lg object-contain"
              unoptimized
            />
          </div>
        ) : (
          <span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary mb-4 text-4xl transition-colors">
            cloud_upload
          </span>
        )}
        <p className="text-body-md text-on-surface mb-2">
          {file ? file.name : "Arraste a foto do desenho aqui"}
        </p>
        <p className="text-label-sm text-on-surface-variant mb-4">
          ou clique para procurar no computador (JPG, PNG)
        </p>
        <button
          type="button"
          className="bg-surface-container-high text-on-surface hover:bg-primary-fixed hover:text-on-primary-fixed rounded-full px-4 py-2 text-label-sm font-semibold transition-colors"
        >
          {file ? "Trocar Arquivo" : "Selecionar Arquivo"}
        </button>
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png"
          onChange={(e) => handleFile(e.target.files?.[0] ?? null)}
          className="hidden"
          aria-label="Selecionar arquivo de imagem"
        />
      </div>
    </div>
  );
}
