export const maxBudget = 2_147_483_647

export const validBudget = (value: number) =>
  Number.isInteger(value) && value >= 0 && value <= maxBudget
