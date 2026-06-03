# Setup Guide: Gemini Gems Workbench

## What I Built

A complete, production-ready Next.js application for testing and iterating on system instructions for Gemini Gems. It includes:

- ✅ React 19 + Next.js 15 with TypeScript
- ✅ Tailwind CSS for styling
- ✅ Three-panel workbench (Editor, Preview, Validation)
- ✅ Live Claude API integration for testing
- ✅ Token counter and instruction validator
- ✅ Draft management with browser storage
- ✅ API route for secure testing
- ✅ Production-ready README and documentation

## File Structure

```
gemini-gems-workbench/
├── app/
│   ├── api/
│   │   └── test/
│   │       └── route.ts           # Claude API testing endpoint
│   ├── globals.css                 # Tailwind + custom styles
│   ├── layout.tsx                  # Root layout
│   ├── page.tsx                    # Home page (loads workbench)
│   └── workbench.tsx               # Main workbench component
├── components/
│   ├── APIKeyModal.tsx             # API key input modal
│   ├── ChecklistPanel.tsx          # Validation & checklist
│   ├── InstructionEditor.tsx       # Left panel: edit instructions
│   └── PreviewPanel.tsx            # Right panel: test & preview
├── lib/
│   ├── types.ts                    # TypeScript type definitions
│   └── utils.ts                    # Token counting & validation
├── .eslintrc.json                  # Linting config
├── .gitignore                      # Git ignore patterns
├── next.config.js                  # Next.js config
├── package.json                    # Dependencies & scripts
├── postcss.config.js               # PostCSS config (Tailwind)
├── README.md                       # User documentation
├── tailwind.config.ts              # Tailwind customization
└── tsconfig.json                   # TypeScript config
```

## How to Get This Into Your GitHub Repo

### Option 1: Copy Files Directly (Recommended for Quick Start)

1. **Clone your GitHub repo locally:**
   ```bash
   git clone https://github.com/mshaffe1111/Gemini-gems-workbench.git
   cd Gemini-gems-workbench
   ```

2. **Copy all project files from my build to your repo:**
   I'll provide you with a compressed archive or file list. Copy these files into your repo directory, preserving the folder structure.

3. **Install dependencies and test:**
   ```bash
   npm install
   npm run dev
   ```

4. **Commit and push:**
   ```bash
   git add .
   git commit -m "Initial commit: Gemini Gems Workbench"
   git push origin main
   ```

### Option 2: Use a Script (If Needed)

If you want me to create a setup script, I can generate one that:
- Downloads the files
- Sets up the directory structure
- Installs dependencies
- Runs a quick test

Just let me know!

## Next Steps

1. **Copy the files** to your repo (or give me the signal and I'll create a file list)
2. **Run `npm install`** to install dependencies
3. **Run `npm run dev`** to test locally
4. **Get your Anthropic API key** from [console.anthropic.com](https://console.anthropic.com)
5. **Open localhost:3000** and paste your API key to start using it

## Deployment

### Deploy to Vercel (1-Click)
1. Push to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repo
4. Click "Deploy" — it's already configured for Next.js

### Deploy Elsewhere
The app is a standard Next.js app, so it works on:
- Netlify
- AWS Amplify
- Self-hosted Node servers
- Docker containers

## What You Can Do Now

- Write system instructions with live token counting
- Test them against Claude in real-time
- Get automatic validation feedback
- Save and manage multiple drafts
- Export tested instructions for deployment

## Questions?

The README has full documentation. If you hit any issues during setup, I'm here to help troubleshoot.

---

**Ready to proceed?** Just let me know:
1. How you want to transfer the files (I can list them, zip them, or create a guide)
2. Any customizations you want before we deploy

