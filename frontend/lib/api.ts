import type { CollegeSearchResponse } from "@/lib/types";

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ?? "http://localhost:8000";

export async function searchColleges(
  query: string,
  signal?: AbortSignal,
): Promise<CollegeSearchResponse> {
  const params = new URLSearchParams({ q: query, limit: "10" });
  const response = await fetch(`${API_BASE_URL}/api/v1/colleges/search?${params}`, {
    signal,
    headers: { Accept: "application/json" },
  });

  if (!response.ok) {
    let message = "College search failed.";
    try {
      const body = (await response.json()) as { detail?: string };
      if (body.detail) message = body.detail;
    } catch {
      // Keep the safe fallback message when the response is not JSON.
    }
    throw new Error(message);
  }

  return (await response.json()) as CollegeSearchResponse;
}
