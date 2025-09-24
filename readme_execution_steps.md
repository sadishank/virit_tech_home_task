# Signup Automation Script
The entire process is fully automated and requires no manual process.
## Overview
This repository contains an automated test script for the Signup Flow of the authorized partner netlify(task).  
The script is built with Cypress and covers signup process:
1. Navigating to the signup page (https://authorized-partner.netlify.app/register)
2. Check the terms and condition button and continue.
3. Enter first name,last name, email, phone number,password, confirm password and next. 
4. ENter the otp(we use Mock OTP)
4. Submitting the form.  
5. Verifying successful account creation. 


## Prerequisites
Node.js 11.4.1
npm 
Cypress 11.4.1

## Setup
1. Clone the repo:
   git clone <https://github.com/sadishank/virit_tech_home_task.git>

2. Install dependencies:
   Before running this scripts following should be installed:

    1. [Node.js](https://nodejs.org/) 
    2. npm (comes with Node.js)
    3. [Git](https://git-scm.com/)
    4. [Cypress](https://www.cypress.io/) 

## Run the Test
- npx cypress open
- To run headless:
  npx cypress run --spec "cypress/e2e/signup_automation.cy.js"
  
  ## Test Data Used
   The following dummy data is used for testing the signup flow:
- First Name: testing123
- Last Name: testing123
- Email: testerr@gmail.com
- Phone Number: 3584573995090
- Password: Test123#
- Confirm Password: Test123#
- OTP (stubbed): 000000 
