'use server';

/**
 * @fileOverview Predicts future spending based on historical data using GenAI.
 *
 * - predictFutureSpending - Predicts future spending based on historical data.
 * - PredictFutureSpendingInput - The input type for the predictFutureSpending function.
 * - PredictFutureSpendingOutput - The return type for the predictFutureSpending function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PredictFutureSpendingInputSchema = z.object({
  historicalData: z
    .string()
    .describe(
      'Historical spending data as a JSON string, with each object containing category, amount, and date fields.'
    ),
  currentBudget: z
    .string()
    .describe('The user current budget as a JSON string, with category and amount fields.'),
  predictionMonths: z
    .number()
    .describe('The number of months into the future to predict spending.'),
});
export type PredictFutureSpendingInput = z.infer<
  typeof PredictFutureSpendingInputSchema
>;

const PredictFutureSpendingOutputSchema = z.object({
  predictedSpending: z
    .string()
    .describe(
      'Predicted future spending as a JSON string, with each object containing category, predictedAmount, and confidence fields.'
    ),
  insights: z
    .string()
    .describe(
      'Insights into potential overspending areas and suggestions for budget adjustments.'
    ),
});
export type PredictFutureSpendingOutput = z.infer<
  typeof PredictFutureSpendingOutputSchema
>;

export async function predictFutureSpending(
  input: PredictFutureSpendingInput
): Promise<PredictFutureSpendingOutput> {
  return predictFutureSpendingFlow(input);
}

const prompt = ai.definePrompt({
  name: 'predictFutureSpendingPrompt',
  input: {schema: PredictFutureSpendingInputSchema},
  output: {schema: PredictFutureSpendingOutputSchema},
  prompt: `You are a personal finance advisor. Analyze the user's historical spending data and current budget to predict future spending and provide insights.

Historical Spending Data: {{{historicalData}}}
Current Budget: {{{currentBudget}}}
Prediction Months: {{{predictionMonths}}}

Based on this data, predict the user's spending for the next {{{predictionMonths}}} months, identify potential overspending areas, and suggest budget adjustments.

Output the predicted spending as a JSON string and provide insights into potential overspending areas and suggestions for budget adjustments.
`,
});

const predictFutureSpendingFlow = ai.defineFlow(
  {
    name: 'predictFutureSpendingFlow',
    inputSchema: PredictFutureSpendingInputSchema,
    outputSchema: PredictFutureSpendingOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
