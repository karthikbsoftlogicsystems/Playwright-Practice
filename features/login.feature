Feature: Login feature test

   Scenario: Login with valid credentials
   Given User should be in login page
   When The user enters username as "standard_user" and password as "secret_sauce"
   And The user clicks the Login button
   Then User lands in Products page
