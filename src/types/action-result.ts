export type ActionResult =
  | { ok: true }
  | {
      ok: false;
      code: "duplicate" | "invalid" | "rate_limited" | "server";
      error: string;
      fieldErrors?: Record<string, string>;
    };
