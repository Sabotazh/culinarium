export type Difficulty = 'easy' | 'medium' | 'hard';

export interface Ingredient {
  id: string;
  name: string;
  amount: number;
  unit: string;
  group?: string;
  optional?: boolean;
}

export interface Step {
  stepNumber: number;
  description: string;
  title?: string;
  imageUrl?: string;
  duration?: number;
}

export interface Nutrition {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber?: number;
}

export interface Recipe {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  images?: string[];

  author: string;
  createdAt: string;
  updatedAt?: string;
  category: string;
  cuisine?: string;
  tags: string[];

  servings: number;
  prepTime: number;
  cookTime: number;
  totalTime: number;
  difficulty: Difficulty;

  ingredients: Ingredient[];
  instructions: Step[];

  nutrition?: Nutrition;
  tips?: string[];
  videoUrl?: string;
  rating?: number;
  reviewsCount?: number;
  isPublished: boolean;
}
