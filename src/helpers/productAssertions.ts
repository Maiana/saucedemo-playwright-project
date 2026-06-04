import { expect } from '@playwright/test';

export type ProductData = {
  title: string;
  description: string;
  price: string;
};

export function expectProductToMatch(
  actual: ProductData,
  expected: ProductData
) {
  expect(actual.title).toBe(expected.title);
  expect(actual.description).toBe(expected.description);
  expect(actual.price).toBe(expected.price);
}