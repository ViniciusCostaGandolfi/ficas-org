import QRCode from "qrcode";

import type { PixInfo } from "./types";

export interface PixViewModel {
  key: string;
  suggestedAmounts: number[];
  qrImageUrl: string | null;
  /** True when the admin stored an image URL instead of a Pix payload. */
  hasImage: boolean;
}

function looksLikeImageUrl(value: string): boolean {
  return /^(https?:\/\/|\/)/i.test(value.trim());
}

/**
 * The admin field historically accepted both an image URL and the raw Pix
 * "copia e cola" payload. Normalize it here: images pass through, payloads are
 * rendered to a data URL so the donation panel always shows a usable QR code.
 */
export async function buildPixViewModel(
  pix: PixInfo | null | undefined,
): Promise<PixViewModel | null> {
  if (!pix?.key) return null;

  const rawQr = (pix.qrImageUrl ?? "").trim();
  if (rawQr && looksLikeImageUrl(rawQr)) {
    return {
      key: pix.key,
      suggestedAmounts: pix.suggestedAmounts ?? [],
      qrImageUrl: rawQr,
      hasImage: true,
    };
  }

  if (rawQr) {
    try {
      const dataUrl = await QRCode.toDataURL(rawQr, {
        errorCorrectionLevel: "M",
        margin: 1,
        width: 360,
        color: { dark: "#0b1220", light: "#ffffff" },
      });
      return {
        key: pix.key,
        suggestedAmounts: pix.suggestedAmounts ?? [],
        qrImageUrl: dataUrl,
        hasImage: true,
      };
    } catch (error) {
      console.error("[pix] unable to render QR code:", error);
    }
  }

  return {
    key: pix.key,
    suggestedAmounts: pix.suggestedAmounts ?? [],
    qrImageUrl: null,
    hasImage: false,
  };
}
