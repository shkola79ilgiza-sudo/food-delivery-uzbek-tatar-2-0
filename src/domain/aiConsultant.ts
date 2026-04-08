import type { ClientFitnessGoal, IDish } from '../types'

export type DishAiHighlight = {
  recommended: boolean
  warnHighCalorie: boolean
}

export function getDishAiHighlight(
  goal: ClientFitnessGoal,
  dish: IDish,
): DishAiHighlight {
  if (goal === 'none') {
    return { recommended: false, warnHighCalorie: false }
  }

  if (goal === 'weight_loss') {
    return {
      recommended: dish.aiWeightLossScore >= 7,
      warnHighCalorie: dish.isHighCalorie || dish.caloriesPerPortion >= 600,
    }
  }

  if (goal === 'mass_gain') {
    return {
      recommended: dish.aiMassGainScore >= 7,
      warnHighCalorie: false,
    }
  }

  return { recommended: false, warnHighCalorie: false }
}
