// Vercel's visitor counts and page speed, without cookies. The scripts only exist on Vercel, so `npm run dev` skips them (`npm run preview` asks for them and gets nothing useful).
// The first one listens to pushState, so moving to another page counts too.
export function loadInsights() {
  if (!import.meta.env.PROD) return;
  for (const name of ["insights", "speed-insights"]) {
    const script = document.createElement("script");
    script.src = `/_vercel/${name}/script.js`;
    document.head.append(script);
  }
}
