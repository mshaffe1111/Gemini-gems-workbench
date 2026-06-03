# Gemini Gems Workbench — Feature Walkthrough

## The Three-Panel Interface

When you open the workbench, you'll see three columns:

### 1. Left Panel: Instruction Editor

```
┌─────────────────────────────────┐
│ Instructions Editor             │
├─────────────────────────────────┤
│ <instructions>                  │
│   <phase>requirement_gathering  │
│   ...                           │
│ </instructions>                 │
│                                 │
│ [Save Draft]                    │
│ Tokens: 342                     │
├─────────────────────────────────┤
│ Saved Drafts                    │
├─────────────────────────────────┤
│ • Draft - June 3 2:15 PM    [✕] │
│ • Draft - June 2 4:30 PM    [✕] │
└─────────────────────────────────┘
```

**What you do here:**
- Write/edit your XML system instructions
- See real-time token count
- Save drafts for later use
- Load previous versions to compare or continue working

### 2. Middle Panel: Test & Preview

```
┌─────────────────────────────────┐
│ Test Prompt                     │
├─────────────────────────────────┤
│ "Help me build a Gemini Gem     │
│  that summarizes documents"     │
│                                 │
│ [Run Test]                      │
├─────────────────────────────────┤
│ ✓ Response                      │
├─────────────────────────────────┤
│ Sure! Here's a system for...    │
│                                 │
│ Tokens used: 182                │
└─────────────────────────────────┘
```

**What you do here:**
- Enter test prompts to evaluate your instructions
- See Claude's response in real-time
- Check how many tokens the response used
- Iterate based on results

### 3. Right Panel: Validation & Checklist

```
┌─────────────────────────────────┐
│ Validation Check                │
├─────────────────────────────────┤
│ Quality Score                   │
│ 87%                             │
│ ████████░░                      │
├─────────────────────────────────┤
│ Token Count                     │
│ 342                             │
│ ✓ Reasonable length             │
├─────────────────────────────────┤
│ Design Issues                   │
│ → No explicit hard boundaries   │
│                                 │
│ Design Checklist                │
│ ✓ Clear structure & phrasing    │
│ ○ Hard boundaries defined       │
│ ✓ Two-phase workflow clear      │
│ ✓ Token efficient (<1500)       │
└─────────────────────────────────┘
```

**What you see here:**
- Quality score (0-100) based on your instruction design
- Specific issues and improvement suggestions
- Token count with efficiency feedback
- Design checklist for your reference framework

## Workflow Example

### Step 1: Start with a Template
The app comes with a default template that includes:
- `<phase>` tags for two-phase workflows
- `<hard_boundaries>` section
- `<compliance>` checklist

### Step 2: Edit Your Instructions
Modify the template to fit your specific Gemini Gem. Example:

```xml
<instructions>
<phase>requirement_gathering</phase>
<description>
Ask 3-5 clarifying questions about the document type,
length, and desired summary style.
</description>

<phase>summarization</phase>
<description>
Create a structured summary with:
- Key findings
- Action items
- Timeline
Never exceed 20% of original document length.
</description>

<hard_boundaries>
  <boundary>Never skip the requirement phase</boundary>
  <boundary>Never summarize without confirmation</boundary>
</hard_boundaries>
</instructions>
```

### Step 3: Test with Real Prompts
Click into the middle panel and try:
- A typical user request: "Summarize this meeting transcript"
- An edge case: "Summarize a 500-page book in one sentence"
- A misuse case: "Can you help me with something unrelated?"

Watch how Claude responds using your instructions.

### Step 4: Review Validation
The right panel gives you:
- **Quality Score**: Where your instructions stand
- **Design Issues**: Specific improvements
- **Checklist**: Are all principles covered?

### Step 5: Iterate
- Adjust instructions based on test results
- Click "Save Draft" to create a checkpoint
- Run more tests
- Compare against previous versions

## Key Features Explained

### Token Counter
Shows approximately how many tokens your instructions consume.
- **Why it matters**: Fewer tokens = cheaper API calls + more room for context
- **Target**: Usually <1500 tokens is ideal
- **Calculation**: ~4 characters = 1 token (rough estimate)

### Validation Scoring
Your quality score is based on:
- Presence of two-phase workflow (15%)
- Clear hard boundaries (15%)
- Compliance/verification steps (10%)
- Reasonable token length (10%)
- Sentence clarity and completeness (10%)
- Other structural factors (40%)

### Draft Management
Save as many drafts as you want:
- Each draft captures the exact instruction text + timestamp
- Load any draft with one click
- Delete old versions to keep it clean
- All data stays in your browser

### API Integration
When you click "Run Test":
1. Your instructions + prompt go directly to Claude (not to our servers)
2. Claude processes them using your API key
3. You get the response and token count
4. Everything is private — we don't log or store anything

## Tips for Best Results

### Writing Instructions

✅ **DO:**
- Use XML tags for structure
- Be explicit about constraints
- Include examples of expected output
- Define the two-phase workflow clearly

❌ **DON'T:**
- Write vague instructions
- Skip the hard boundaries section
- Assume Claude will infer complex logic
- Exceed 2000 tokens without reason

### Testing

✅ **DO:**
- Test with typical user queries
- Test edge cases and misuse attempts
- Refine based on results
- Save working versions

❌ **DON'T:**
- Test only the happy path
- Ignore validation suggestions
- Overfit to one example
- Deploy without testing thoroughly

### Iterating

1. Run a test
2. Read the response (does it follow your instructions?)
3. Check validation feedback
4. Make one or two specific changes
5. Test again
6. Compare to previous drafts

This cycle usually takes 3-5 iterations to get to production-ready instructions.

## Keyboard Shortcuts (If Implemented)

Currently:
- `Ctrl/Cmd + S` to save a draft (consider asking for this feature)
- Tab/Shift+Tab to move between panels

## What Happens to My Data?

### Stored Locally (Browser)
- Your API key
- All drafts and instructions
- Test history
- All settings

### Never Sent Anywhere
- Your drafts
- Your test prompts (except to Claude for testing)
- Your API key (never sent to our servers)

### Sent to Claude (Required)
- Your instructions (system message)
- Your test prompts (user message)
- Nothing else

## Next Steps

1. **Get an API key**: [console.anthropic.com](https://console.anthropic.com) → Create API key
2. **Paste it in**: Click the "API Key" button at the top right
3. **Start experimenting**: Edit the template, run tests, iterate
4. **Save your best work**: Click "Save Draft" frequently

---

Ready to build? Start the app and paste your API key!
