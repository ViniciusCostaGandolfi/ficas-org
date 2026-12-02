import { useState } from "react";

import { formatCurrency } from "~/lib/format";
import type { PixViewModel } from "~/lib/pix.server";

import { CheckCircleIcon, PixIcon } from "./Icons";

function CopyKeyButton({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard may be unavailable (insecure context) — ignore silently.
    }
  }

  return (
    <button
      type="button"
      className={`btn ${copied ? "btn-success" : "btn-primary"}`}
      onClick={handleCopy}
    >
      {copied ? <CheckCircleIcon className="h-4 w-4" /> : null}
      {copied ? "Chave copiada!" : "Copiar chave"}
    </button>
  );
}

export function PixPanel({ pix }: { pix: PixViewModel | null }) {
  return (
    <section className="surface-mesh flex flex-col gap-6 rounded-[2rem] border border-base-300/70 p-6 sm:p-8">
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-box bg-secondary/10 text-secondary">
          <PixIcon className="h-6 w-6" />
        </span>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-secondary">
            Doação
          </p>
          <h2 className="font-display text-2xl font-semibold">Doe via Pix</h2>
        </div>
      </div>

      {pix ? (
        <>
          {pix.hasImage ? (
            <img
              src={pix.qrImageUrl ?? undefined}
              alt="QR Code para doação via Pix"
              className="mx-auto h-48 w-48 rounded-2xl border border-base-300 bg-base-100 p-2 shadow-sm"
            />
          ) : (
            <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-base-300 bg-base-100/70 px-5 py-8 text-center">
              <PixIcon className="h-10 w-10 text-base-content/25" />
              <p className="text-sm text-base-content/60">
                Use a chave Pix abaixo no aplicativo do seu banco.
              </p>
            </div>
          )}

          <div>
            <p className="label">
              <span className="text-sm font-medium">Chave Pix (CNPJ)</span>
            </p>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <input
                readOnly
                value={pix.key}
                aria-label="Chave Pix"
                className="input w-full font-mono text-sm"
              />
              <CopyKeyButton value={pix.key} />
            </div>
          </div>

          {pix.suggestedAmounts.length > 0 ? (
            <div>
              <p className="label">
                <span className="text-sm font-medium">Valores sugeridos</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {pix.suggestedAmounts.map((amount) => (
                  <span
                    key={amount}
                    className="rounded-full border border-base-300 bg-base-100 px-3 py-1.5 text-sm font-semibold text-primary"
                  >
                    {formatCurrency(amount)}
                  </span>
                ))}
              </div>
            </div>
          ) : null}
        </>
      ) : (
        <p className="text-sm leading-relaxed text-base-content/70">
          Nenhuma chave Pix cadastrada ainda. As informações de doação podem ser
          configuradas no painel administrativo.
        </p>
      )}

      <p className="text-xs leading-relaxed text-base-content/55">
        O FICAS é uma associação sem fins lucrativos. Sua contribuição apoia
        programas, assessorias e ações gratuitas de formação e articulação.
      </p>
    </section>
  );
}
