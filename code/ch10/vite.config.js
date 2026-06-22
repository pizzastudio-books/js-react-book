import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// React 프로젝트라 react 플러그인 한 줄을 더합니다.
export default defineConfig({ plugins: [react()] })
