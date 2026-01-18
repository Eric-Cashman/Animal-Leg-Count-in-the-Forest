const countFourLeggedAnimals = require('./countAnimalLegs');

describe('Four Legged Animals', () => {
  test('Example 1 - lion/deer/elephant', () => {
    expect(countFourLeggedAnimals(['lion','monkey','deer','snake','elephant'])).toBe(3);
  });
  

  test('Example 2 - only horse', () => {
    expect(countFourLeggedAnimals(['frog','horse','spider','ant'])).toBe(1); 
  });
  

  test('All four-legged animals', () => {
    expect(countFourLeggedAnimals(['dog','cat','horse'])).toBe(3);          
  });
  

  test('Empty array', () => {
    expect(countFourLeggedAnimals([])).toBe(0);
  });
  

  test('No four-legged animals', () => {
    expect(countFourLeggedAnimals(['snake','spider','monkey'])).toBe(0);
  });
  

  test('Duplicate animals', () => {
    expect(countFourLeggedAnimals(['lion','lion','dog'])).toBe(3);
  });
  
});
