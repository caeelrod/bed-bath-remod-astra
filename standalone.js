// Produce a portable version alongside the smaller, split web build.
import { build } from "vite";
import { readFileSync, writeFileSync, readdirSync } from "node:fs";

const { output } = await build({
  build: {
    write: false,
    assetsInlineLimit: Infinity,
    rolldownOptions: { output: { codeSplitting: false } },
  },
});
const js = output.find((f) => f.isEntry).code;
const css = output.find((f) => f.fileName.endsWith(".css")).source;
const inline = (path, type) =>
  "data:image/" +
  type +
  ";base64," +
  readFileSync("public/" + path).toString("base64");
const photos = Object.fromEntries(
  readdirSync("public/images")
    .filter((f) => f.endsWith(".webp"))
    .map((f) => [f.slice(0, -5), inline("images/" + f, "webp")]),
);
const logo = inline("sun.svg", "svg+xml");
const html = readFileSync("index.html", "utf8")
  .replace("./sun.svg", logo)
  .replace(/<link rel="preload".*?>/, "")
  .replace(
    "</head>",
    () =>
      "<style>" +
      css.replace("../images/samples.webp", photos.samples) +
      "</style></head>",
  )
  .replace(
    /<script.*?<\/script>/,
    () =>
      "<script>window.astraImages=" +
      JSON.stringify(photos) +
      '</script>\n<script type="module">' +
      js.replaceAll("./sun.svg", logo).replaceAll("</script", "<\\/script") +
      "</script>",
  );
const notices = readFileSync("public/NOTICES.txt", "utf8")
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;");
writeFileSync(
  "dist/Astra.html",
  html.replace("</body>", () => "<pre hidden>" + notices + "</pre></body>"),
);
