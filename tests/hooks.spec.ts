import { test, expect } from '@playwright/test';

test.describe('Hooks', () => {

  test.beforeAll(() => console.log('Before all'));
  
  test.beforeEach(() => console.log('Before each'));
  
  test('Test A',() => console.log('Test A'));
  
  test('Test B',() => console.log('Test B'));

  test.afterAll(() => console.log('After all'));
  

});
