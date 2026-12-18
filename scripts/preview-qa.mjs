import { copyFileSync } from 'node:fs'
if(process.env.VERCEL_ENV === 'preview'){
  copyFileSync('scripts/preview-qa.html','public/preview-qa.html')
  copyFileSync('node_modules/hls.js/dist/hls.min.js','public/qa-hls.js')
}
