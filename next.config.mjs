import { basePath, onVercel } from "./site.mjs";

export default {
  ...(!onVercel && { output: "export" }),
  basePath,
  trailingSlash: true,
};
