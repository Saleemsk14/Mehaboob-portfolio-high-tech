import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'fs'
import path from 'path'
import { execFileSync } from 'child_process'

// Copy user's background image and portrait photo to public/images/
try {
  const brainDir = 'C:/Users/HP/.gemini/antigravity-ide/brain/4c155817-bdf3-4167-8801-402d2b188f30'
  if (fs.existsSync(brainDir)) {
    const publicImgDir = path.resolve(__dirname, 'public/images')
    if (!fs.existsSync(publicImgDir)) {
      fs.mkdirSync(publicImgDir, { recursive: true })
    }
    
    // Copy background
    const userBg = path.join(brainDir, 'media__1785321826974.png')
    if (fs.existsSync(userBg)) {
      fs.copyFileSync(userBg, path.join(publicImgDir, 'runway-bg.png'))
    }

    // Copy portrait photo
    const userPortrait = path.join(brainDir, 'media__1785322136533.jpg')
    if (fs.existsSync(userPortrait)) {
      fs.copyFileSync(userPortrait, path.join(publicImgDir, 'portrait.png'))
    }
  }

  // Extract portfolio_leeshark-main.zip
  const zipFile = path.resolve(__dirname, 'portfolio_leeshark-main.zip')
  const extractDir = path.resolve(__dirname, 'extracted_portfolio')
  if (fs.existsSync(zipFile) && !fs.existsSync(extractDir)) {
    const psExe = 'C:\\Windows\\System32\\WindowsPowerShell\\v1.0\\powershell.exe'
    execFileSync(psExe, ['-Command', `Expand-Archive -Path '${zipFile}' -DestinationPath '${extractDir}' -Force`])
    console.log('Successfully unzipped portfolio_leeshark-main.zip!')
  }

  // Copy assets from extracted_portfolio to public/assets
  const extractedSrcAssets = path.resolve(__dirname, 'extracted_portfolio/portfolio_leeshark-main/src/assets')
  const publicAssetsDir = path.resolve(__dirname, 'public/assets')
  if (fs.existsSync(extractedSrcAssets)) {
    if (!fs.existsSync(publicAssetsDir)) fs.mkdirSync(publicAssetsDir, { recursive: true })
    
    // Copy hero center image
    const heroCenter = path.join(extractedSrcAssets, 'hero_assets/hero_center.png')
    if (fs.existsSync(heroCenter)) fs.copyFileSync(heroCenter, path.join(publicAssetsDir, 'hero_center.png'))

    // Copy about image
    const aboutImg = path.join(extractedSrcAssets, 'about_section/about_section.png')
    if (fs.existsSync(aboutImg)) fs.copyFileSync(aboutImg, path.join(publicAssetsDir, 'about_section.png'))

    // Copy contact video
    const contactVid = path.join(extractedSrcAssets, 'contact_assets/contact_bg.mp4')
    if (fs.existsSync(contactVid)) fs.copyFileSync(contactVid, path.join(publicAssetsDir, 'contact_bg.mp4'))
  }
} catch (e) {
  console.log('Copy assets error:', e)
}

export default defineConfig({
  plugins: [react()],
})
