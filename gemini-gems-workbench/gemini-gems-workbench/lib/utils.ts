// Rough token estimation (Claude uses ~4 chars per token on average)
export function estimateTokens(text: string): number {
  return Math.ceil(text.length / 4);
}

export interface ValidationResult {
  isValid: boolean;
  issues: string[];
  score: number; // 0-100
}

export function validateInstructions(instructions: string): ValidationResult {
  const issues: string[] = [];
  let score = 100;

  // Check for XML structure
  if (!instructions.includes('<instructions') || !instructions.includes('</instructions>')) {
    issues.push('Missing <instructions> wrapper tags');
    score -= 20;
  }

  // Check for two-phase workflow enforcement
  if (!instructions.toLowerCase().includes('phase') && !instructions.toLowerCase().includes('step 1') && !instructions.toLowerCase().includes('first')) {
    issues.push('No clear two-phase workflow detected');
    score -= 15;
  }

  // Check for hard boundaries
  if (!instructions.toLowerCase().includes('never') && !instructions.toLowerCase().includes('must not') && !instructions.toLowerCase().includes('forbidden')) {
    issues.push('No explicit hard boundaries found');
    score -= 15;
  }

  // Check for compliance techniques
  if (!instructions.toLowerCase().includes('checklist') && !instructions.toLowerCase().includes('verify') && !instructions.toLowerCase().includes('validate')) {
    issues.push('Consider adding verification/validation steps');
    score -= 10;
  }

  // Check for token efficiency
  const tokens = estimateTokens(instructions);
  if (tokens > 1500) {
    issues.push(`Instructions are relatively long (${tokens} tokens). Consider consolidating.`);
    score -= 10;
  }

  // Check for clarity
  const sentenceCount = (instructions.match(/[.!?]/g) || []).length;
  if (sentenceCount < 3) {
    issues.push('Instructions appear quite brief. Ensure clarity and completeness.');
    score -= 10;
  }

  return {
    isValid: issues.length === 0,
    issues,
    score: Math.max(0, score),
  };
}

export function highlightXML(code: string): string {
  return code
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
