export interface InstructionDraft {
  id: string;
  name: string;
  instructions: string;
  createdAt: number;
  updatedAt: number;
  tags: string[];
}

export interface TestResult {
  prompt: string;
  response: string;
  tokensUsed: number;
  timestamp: number;
  success: boolean;
  error?: string;
}

export interface WorkbenchState {
  apiKey: string;
  currentDraft: InstructionDraft | null;
  drafts: InstructionDraft[];
  testHistory: TestResult[];
  isLoading: boolean;
}
