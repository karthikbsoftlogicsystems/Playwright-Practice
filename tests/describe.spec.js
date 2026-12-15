import {test} from '@playwright/test';

test.describe('Login Testcases',()=>{
    test.beforeAll('Test setup',()=>{
        console.log('Login Test setup')
    });
    test('Login with valid user invalid pass',()=>{
         console.log('Test for valid user & invalid pass')
    });
     test('Login with invalid user invalid pass',()=>{
         console.log('Test for invalid user & invalid pass')
    });
     test('Login with valid user valid pass',()=>{
         console.log('Test for valid user & valid pass')
    });
     test.afterAll('Test teardown',()=>{
        console.log('Login Test exit')
    });
});