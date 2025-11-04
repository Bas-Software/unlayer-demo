import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import {ngrok} from "vite-plugin-ngrok";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), ngrok({
    authtoken:'1vuvgXeSejdfmtXFfmwSQOK0S6A_5JEWVHd3rEGMQ7pCQUghE',
    hostname: 'bas-unlayer.ngrok.app'
  })],
  server: {
    allowedHosts: ['bas-unlayer.ngrok.app']
  }
})
