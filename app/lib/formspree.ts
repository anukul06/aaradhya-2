export const FORMSPREE_ENDPOINT = "https://formspree.io/f/meaqdogy";

export interface FormspreeSubmissionResult {
  ok: boolean;
  error?: string;
}

/**
 * Submits form payload to Formspree endpoint
 */
export async function submitToFormspree(
  data: Record<string, unknown>
): Promise<FormspreeSubmissionResult> {
  try {
    const response = await fetch(FORMSPREE_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const errorJson = await response.json().catch(() => null);
      const errorMessage =
        errorJson?.errors?.map((e: { message?: string }) => e.message).join(", ") ||
        errorJson?.error ||
        "Failed to submit form. Please try again or reach out on WhatsApp.";
      return { ok: false, error: errorMessage };
    }

    return { ok: true };
  } catch (err: unknown) {
    const errorMsg =
      err instanceof Error
        ? err.message
        : "Network error occurred while submitting inquiry. Please try again.";
    return { ok: false, error: errorMsg };
  }
}
