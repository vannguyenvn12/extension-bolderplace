import { defineManifest } from '@crxjs/vite-plugin';

export default defineManifest({
  manifest_version: 3,
  name: 'Bolderplace',
  version: '0.0.1',
  description: 'CRXJS + Vite + React + TS + Tailwind boilerplate',
  action: {
    default_title: 'Bolderplace',
    default_popup: 'src/popup/index.html',
  },
  options_page: 'src/options/index.html',
  background: {
    service_worker: 'src/background/index.ts',
    type: 'module',
  },
  // icons: {
  //   '16': 'public/icon-16.png',
  //   '48': 'public/icon-48.png',
  //   '128': 'public/icon-128.png',
  // },
  host_permissions: ['https://*/*', 'http://*/*'],
  content_scripts: [
    {
      matches: ['<all_urls>'],
      js: ['src/content/index.tsx'],
      css: ['src/content/content.css'],
      run_at: 'document_end',
    },
  ],
  web_accessible_resources: [
    {
      resources: ['src/content/content.css'],
      matches: ['<all_urls>'],
    },
  ],
});
