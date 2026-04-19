import { GoogleGenerativeAI, SchemaType } from '@google/generative-ai';
import { ReviewResponse, ReviewResponseSchema } from './schema';

export class GeminiClient {
  private genAI: GoogleGenerativeAI;
  private model: any;

  constructor(apiKey: string) {
    this.genAI = new GoogleGenerativeAI(apiKey);
    this.model = this.genAI.getGenerativeModel({
      model: 'gemini-2.5-flash', 
      generationConfig: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: SchemaType.OBJECT,
          properties: {
            risk_level: {
              type: SchemaType.STRING,
              enum: ['low', 'medium', 'high'],
            },
            risk_reasons: {
              type: SchemaType.ARRAY,
              items: { type: SchemaType.STRING },
            },
            summary: {
              type: SchemaType.STRING,
            },
            inline_comments: {
              type: SchemaType.ARRAY,
              items: {
                type: SchemaType.OBJECT,
                properties: {
                  file: { type: SchemaType.STRING },
                  line: { type: SchemaType.NUMBER },
                  comment: { type: SchemaType.STRING },
                },
                required: ['file', 'line', 'comment'],
              },
            },
            missing_tests: {
              type: SchemaType.ARRAY,
              items: { type: SchemaType.STRING },
            },
            ship_recommendation: {
              type: SchemaType.STRING,
              enum: ['approve', 'request_changes', 'needs_discussion'],
            },
          },
          required: ['risk_level', 'risk_reasons', 'summary', 'inline_comments', 'missing_tests', 'ship_recommendation'],
        },
      },
    });
  }

  async analyzePR(diff: string, context: string): Promise<ReviewResponse> {
    const systemPrompt = `You are a senior software engineer reviewing a pull request.
You have access to:
1. The PR Diff
2. Repository context (file tree, README, related files)

Your job:
- Assess deployment risk (low, medium, or high)
- Summarize the PR in 2-4 sentences
- Provide specific, line-level comments on technical issues (not nitpicks)
- Identify missing test scenarios
- Provide a ship recommendation

Return your response ONLY in JSON format following the requested structure.`;

    const userPrompt = `## CODEBASE CONTEXT
${context}

## PR DIFF
${diff}

Analyze this change and return JSON matching the schema.`;

    const result = await this.model.generateContent([
      { text: systemPrompt },
      { text: userPrompt },
    ]);

    const responseText = result.response.text();
    const json = JSON.parse(responseText);
    
    // Validate with Zod
    return ReviewResponseSchema.parse(json);
  }
}
