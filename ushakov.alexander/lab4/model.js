export class Recipe {
  constructor(title, ingredients, steps) {
    this.title = title;
    this.ingredients = ingredients;
    this.steps = steps;
  }

  addIngredient(ingredient) {
    this.ingredients.push(ingredient);
  }

  removeIngredient(ingredient) {
    const index = this.ingredients.indexOf(ingredient);
    if (index !== -1) {
      this.ingredients.splice(index, 1);
    }
  }

  addStep(step) {
    this.steps.push(step);
  }

  removeStep(step) {
    const index = this.steps.indexOf(step);
    if (index !== -1) {
      this.steps.splice(index, 1);
    }
  }

  get ingredientCount() {
    return this.ingredients.length;
  }

  get stepsCount() {
    return this.steps.length;
  }
}

export function groupByIngredientsCount(recipes) {
  const result = {};
  for (const recipe of recipes) {
    const ingredientsCount = recipe.ingredientCount;
    if (!result[ingredientsCount]) {
      result[ingredientsCount] = [];
    }
    result[ingredientsCount].push(recipe);
  }
  return result;
}

export function uniqueIngredients(recipes) {
  return [...new Set(recipes.flatMap((r) => r.ingredients))];
}

export function recipesByIngredient(recipes, ingredient) {
  return recipes.filter((recipe) => recipe.ingredients.includes(ingredient));
}

export function groupByStepsCount(recipes) {
  const result = {};
  for (const recipe of recipes) {
    const stepsCount = recipe.steps.length;
    if (!result[stepsCount]) {
      result[stepsCount] = [];
    }
    result[stepsCount].push(recipe);
  }
  return result;
}

export function recipesNames(recipes) {
  return recipes.map((recipe) => recipe.title);
}
