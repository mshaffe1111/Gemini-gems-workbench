# Gemini Gems Workbench

A production-grade workbench for crafting and testing system instructions for Google Gemini Gems using Claude.

## Features

- **Instruction Editor** — Write and edit XML system instructions with live token counting
- **Live Testing** — Test your instructions in real-time using the Claude API
- **Validation Checking** — Automatic validation against design principles (hard boundaries, two-phase workflows, token efficiency)
- **Draft Management** — Save, load, and manage multiple instruction drafts
- **Browser Storage** — All work is saved locally in your browser; nothing is sent to external servers

## Quick Start

### Prerequisites

- Node.js 18+ and npm
- An Anthropic API key (get one at [console.anthropic.com](https://console.anthropic.com))

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### First Use

1. Click the "API Key" button in the top right
2. Paste your Anthropic API key (it's only stored locally in your browser)
3. Start writing and testing instructions

## How to Use

### Writing Instructions

The **Instruction Editor** on the left is where you write your XML system instructions. The workbench includes a default template with:

- `<phase>` tags for organizing two-phase workflows
- `<hard_boundaries>` for non-negotiable constraints
- `<compliance>` sections for validation checklists

### Testing

In the **Preview Panel** on the right:

1. Enter a test prompt in the "Test Prompt" textarea
2. Click "Run Test" to send it to Claude using your instructions
3. Claude's response appears immediately below

### Validation

The **Checklist Panel** shows:

- **Quality Score** — A 0-100 score based on instruction completeness
- **Token Count** — How many tokens your instructions use (~4 chars per token)
- **Design Issues** — Specific suggestions for improvement
- **Design Checklist** — Quick validation of key principles

### Saving Drafts

Click "Save Draft" to create a checkpoint. All drafts are stored in your browser and appear in the "Saved Drafts" list. You can load, update, or delete them anytime.

## Design Principles

This workbench enforces:

1. **Hard Boundaries** — Non-negotiable constraints that Claude must follow
2. **Two-Phase Workflows** — Explicit separation between gathering requirements and executing tasks
3. **Token Efficiency** — Instructions should be concise (ideally <1500 tokens)
4. **Compliance Verification** — Checklists ensure instructions are complete before deployment

## API Reference

### POST /api/test

Tests instructions against a prompt using the Claude API.

**Request:**
```json
{
  "apiKey": "sk-ant-...",
  "instructions": "<instructions>...</instructions>",
  "prompt": "Your test prompt here"
}
```

**Response:**
```json
{
  "response": "Claude's response text",
  "tokensUsed": 142
}
```

## Deployment

### Vercel (Recommended)

1. Push this repo to GitHub
2. Import it in [Vercel](https://vercel.com)
3. Deploy with one click

### Self-Hosted

```bash
# Build the app
npm run build

# Start the server
npm start
```

The app runs on `http://localhost:3000` by default.

## Security Notes

- API keys are stored **only in your browser's localStorage**
- API keys are **never** sent to our servers or logged
- All instruction testing happens directly between your browser and Anthropic's API
- No data is collected or stored on backend servers

## Troubleshooting

**"API request failed" error**
- Verify your API key is valid
- Check your Anthropic account has available credits
- Ensure your key starts with `sk-ant-`

**Instructions not being respected**
- Check the Validation panel for design issues
- Review the two-phase workflow is clearly defined
- Ensure hard boundaries use explicit language (never, must not, forbidden)

**Browser storage lost**
- Check that localStorage is enabled in your browser
- Don't clear browser data while actively working
- Consider exporting/backing up drafts

## Development

```bash
# Run linter
npm run lint

# Run in development mode with hot reload
npm run dev
```

## License

MIT
