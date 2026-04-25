export async function getRecipeFromMistral(ingredientsArr) {
    const ingredients = ingredientsArr.join(", ")

    return `
## Creamy Chicken Pasta

Based on your ingredients: ${ingredients}

### Ingredients
- Chicken
- Pasta
- Corn
- Heavy cream
- Spices
- Salt and pepper

### Instructions
1. Cook the pasta until tender.
2. Season and cook the chicken.
3. Add corn and heavy cream.
4. Mix everything together.
5. Simmer for a few minutes.
6. Serve warm and enjoy!
`
}