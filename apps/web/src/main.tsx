import { missingEnvKeys } from "./lib/env";
import "./index.css";

// Static imports of the app shell would evaluate the Supabase client (which
// needs env values) before any check could run, so the real entry point lives
// in bootstrap.tsx and only loads once required env is known-present. With
// missing env we render a visible configuration error instead of the blank
// screen a top-level throw produces.
if (missingEnvKeys.length > 0) {
  console.error(
    `[On Deck] This build is missing required environment variables: ${missingEnvKeys.join(", ")}. ` +
      "Set them for this environment in your hosting dashboard (e.g. Vercel → Settings → " +
      "Environment Variables, including the Preview environment) and redeploy."
  );
  document.getElementById("root")!.innerHTML = `
    <div style="min-height:100svh;display:flex;align-items:center;justify-content:center;background:#f6f2e8;padding:24px;font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#16191f;">
      <div style="max-width:560px;background:#ffffff;border-radius:4px;box-shadow:0 18px 50px rgb(22 25 31 / 0.12);padding:32px;">
        <div style="display:flex;align-items:center;gap:10px;">
          <svg width="28" height="28" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <circle cx="24" cy="24" r="22" fill="#2f6f4e"/>
            <path d="M14 5.5 C 22 13, 22 35, 14 42.5" stroke="#f6f2e8" stroke-width="2" stroke-linecap="round"/>
            <path d="M34 5.5 C 26 13, 26 35, 34 42.5" stroke="#f6f2e8" stroke-width="2" stroke-linecap="round"/>
          </svg>
          <span style="font-weight:900;font-size:18px;">On&nbsp;Deck</span>
        </div>
        <h1 style="margin:18px 0 8px;font-size:22px;font-weight:900;">This deployment is missing configuration.</h1>
        <p style="margin:0 0 14px;line-height:1.6;color:rgb(22 25 31 / 0.72);">
          The app was built without the following required environment variables, so it cannot start:
        </p>
        <pre style="margin:0 0 14px;background:#f6f2e8;border-radius:4px;padding:12px 14px;font-size:14px;overflow:auto;">${missingEnvKeys.join("\n")}</pre>
        <p style="margin:0;line-height:1.6;color:rgb(22 25 31 / 0.72);">
          Set them for <strong>this</strong> environment in the hosting dashboard (on Vercel:
          Settings &rarr; Environment Variables &mdash; tick the matching environment, e.g. Preview),
          then redeploy.
        </p>
      </div>
    </div>`;
} else {
  void import("./bootstrap");
}
