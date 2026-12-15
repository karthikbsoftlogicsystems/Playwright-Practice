import {test} from '@playwright/test';

test.beforeEach(({},testInfo)=>{
   console.log("Test Title"+ testInfo.title )
});

test.describe('Login Tests',()=>{

    test('Login with valid cred',()=>{
        console.log("Test for login valid cred")
    });
    
    test('Login with Invalid cred',()=>{
        console.log("Test for login Invalid cred")
    });

    test('Login with Invalid user valid pass',()=>{
        console.log("Invalid user and valid pass")
    });
});

test.describe('Homepage Tests',()=>{

    test('Checking display of Logo',()=>{
        console.log("Test for Homepage logo")
    });
    
    test('Checking for products',()=>{
        console.log("Test for homepage products")
    });

    test('Checking for footer',()=>{
        console.log("Test homepage footer links")
    });
});