export const recetaSchema = {
  type: 'object',
  required: [
    'id',
    'name',
    'ingredients',
    'prepTimeMinutes',
    'difficulty',
    'rating',
  ],
  properties: {
    id: { type: 'number' },
    name: { type: 'string', minLength: 1 },
    ingredients: {
      type: 'array',
      items: { type: 'string' },
      minItems: 1,
    },
    prepTimeMinutes: { type: 'number' },
    difficulty: { type: 'string' },
    rating: { type: 'number' },
  },
};
