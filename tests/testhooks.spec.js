import {test} from '@playwright/test';

test.beforeAll('Runs before all test',()=>{
    console.log("Runs before all test methods")
});

test.beforeEach('Runs everytime before test',()=>{
   console.log("Runs before each test method")
});

test('Test1 Method',()=>{
   console.log("Test1 is running")
});

test('Test2 Method',()=>{
   console.log("Test2 is running")
});

test.afterEach('Runs everytime after test method',()=>{
     console.log("Runs after each test method")
});

test.afterAll('Runs once after all',()=>{
   console.log("Runs once after all test")
});