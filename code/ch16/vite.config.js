import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// React 프로젝트라 react 플러그인을 하나 더합니다.
export default defineConfig({
  plugins: [react()],
});
