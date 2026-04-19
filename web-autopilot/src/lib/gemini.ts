import { GoogleGenerativeAI, SchemaType } from '@google/generative-ai';
import { ReviewResponseSchema } from '@/lib/schema';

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
            risk_level: { type: SchemaType.STRING, enum: ['low', 'medium', 'high'] },
            risk_reasons: { type: SchemaType.ARRAY, items: { type: SchemaType.STRING } },
            summary: { type: SchemaType.STRING },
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
            missing_tests: { type: SchemaType.ARRAY, items: { type: SchemaType.STRING } },
            ship_recommendation: { type: SchemaType.STRING, enum: ['approve', 'request_changes', 'needs_discussion'] },
            pr_description: { type: SchemaType.STRING },
          },
          required: ['risk_level', 'risk_reasons', 'summary', 'inline_comments', 'missing_tests', 'ship_recommendation', 'pr_description'],
        },
      },
    });
  }

  async analyzePR(diff: string, context: string) {
    const systemPrompt = `You are a senior software engineer reviewing a pull request.
Analyze the provided diff and codebase context. Provide architectural insights, risk assessment, and specific inline feedback.
Additionally, generate a 'Perfect PR Description' in Markdown format that summarizes the changes, technical decisions, and impact.`;

    const userPrompt = `## CODEBASE CONTEXT\n${context}\n\n## PR DIFF\n${diff}`;

    const result = await this.model.generateContent([
      { text: systemPrompt },
      { text: userPrompt },
    ]);

    const responseText = result.response.text();
    return ReviewResponseSchema.parse(JSON.parse(responseText));
  }
}
