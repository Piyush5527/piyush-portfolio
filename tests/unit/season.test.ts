import { expect, test } from 'vitest'
import { seasonForMonth } from '@/lib/season'

test('seasonal effects follow the local seasonal calendar', () => {
  expect(Array.from({ length: 12 }, (_, month) => seasonForMonth(month))).toEqual([
    'winter',
    'winter',
    'summer',
    'summer',
    'summer',
    'rainy',
    'rainy',
    'rainy',
    'rainy',
    'autumn',
    'autumn',
    'winter',
  ])
})
