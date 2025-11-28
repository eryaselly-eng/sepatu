'use server';
/**
 * @fileOverview This file defines a Genkit flow for providing AI-powered product recommendations based on a customer's viewing history.
 *
 * - `getProductRecommendations`: A function that takes a customer's viewing history and returns a list of recommended product IDs.
 * - `ProductRecommendationsInput`: The input type for the `getProductRecommendations` function, containing the customer's viewing history.
 * - `ProductRecommendationsOutput`: The output type for the `getProductRecommendations` function, containing a list of recommended product IDs.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProductRecommendationsInputSchema = z.object({
  viewingHistory: z.array(z.string()).describe('An array of product IDs representing the customer\'s viewing history.'),
});
export type ProductRecommendationsInput = z.infer<typeof ProductRecommendationsInputSchema>;

const ProductRecommendationsOutputSchema = z.object({
  recommendedProductIds: z.array(z.string()).describe('An array of product IDs that are recommended for the customer.'),
});
export type ProductRecommendationsOutput = z.infer<typeof ProductRecommendationsOutputSchema>;

// Define a tool to filter product recommendations (e.g., by stock level, category)
const filterProducts = ai.defineTool({
  name: 'filterProducts',
  description: 'Filters a list of product IDs based on certain criteria such as availability and category.',
  inputSchema: z.object({
    productIds: z.array(z.string()).describe('The list of product IDs to filter.'),
  }),
  outputSchema: z.array(z.string()).describe('The filtered list of product IDs.'),
},
async (input) => {
    // Placeholder implementation: In a real application, this would call a service
    // to filter the products based on some criteria (e.g., availability, category).
    // For now, we just return the original list.
    return input.productIds;
  }
);

const productRecommendationsPrompt = ai.definePrompt({
  name: 'productRecommendationsPrompt',
  input: {schema: ProductRecommendationsInputSchema},
  output: {schema: ProductRecommendationsOutputSchema},
  tools: [filterProducts],
  system: `You are an expert product recommendation system for an online shoe store. Based on the customer's viewing history, you will suggest other shoes that they might be interested in. Use the filterProducts tool to ensure that the recommended products are in stock and relevant.

  The customer's viewing history is as follows:
  {{#each viewingHistory}}
  - {{this}}
  {{/each}}
  `,
  prompt: `Recommend product IDs, calling the filterProducts tool to filter them.`,
  config: {
    safetySettings: [
      {
        category: 'HARM_CATEGORY_HATE_SPEECH',
        threshold: 'BLOCK_ONLY_HIGH',
      },
      {
        category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
        threshold: 'BLOCK_NONE',
      },
      {
        category: 'HARM_CATEGORY_HARASSMENT',
        threshold: 'BLOCK_MEDIUM_AND_ABOVE',
      },
      {
        category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
        threshold: 'BLOCK_LOW_AND_ABOVE',
      },
    ],
  },
});

const productRecommendationsFlow = ai.defineFlow(
  {
    name: 'productRecommendationsFlow',
    inputSchema: ProductRecommendationsInputSchema,
    outputSchema: ProductRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await productRecommendationsPrompt(input);
    return output!;
  }
);

export async function getProductRecommendations(input: ProductRecommendationsInput): Promise<ProductRecommendationsOutput> {
  return productRecommendationsFlow(input);
}
