import {test} from '@playwright/test';

test('Verify Login Page',{tag:"@smoke"},async()=>{
    console.log("Login page Test")
});

test('Verify Home Page',{tag:"@regression"},async()=>{
    console.log("Home page Test")
});

test('Verify Product Page',{tag:"@smoke"},async()=>{
    console.log("Product page Test")
});

test('Verify Cart Page',{tag:["@sanity","@regression"]},async()=>{
    console.log("Cart page Test")
});


test('Verify Payment Page',{tag:"@sanity"},async()=>{
    console.log("Payment page Test")
});

test('Verify Checkout Page',{tag:"@smoke"},async()=>{
    console.log("Checkout page Test")
});