// testfile.spec.ts
// testfile.test.ts

// 1. How do we enter an input inside the textbox
// 2. Validate if the input field have a value "input"
// 3. Click on an element

import {test, expect} from '@playwright/test'

test("Login into application", async ({page})=>{

    // Goto the url
    // fill the username
    // expect the username should have "username" that we have filled.
    // fill the password
    // click on Submit button
    // expect if the dashboard page is visible

    // goto(url:string) It helps us in launching the url on the given browser
    // url should starts with http/https

    // fill("string") - Set the value inside the input field

    // click() - Click on an element


    await page.goto("https://practicetestautomation.com/practice-test-login/")

    // await page.getByRole('textbox', {name: 'Username'}).fill("student")
    await page.getByLabel("Username").fill("student")

    // toHaveValue("value") - Checks if the INPUT field is having the value
    // as "value". It is only applicable for INPUT field and drop down element.

    await expect.soft(page.getByLabel("Username")).toHaveValue("student")

    // pressSequentially("string") - Set the value inside the input field but
    // character by character

    await page.getByRole('textbox', {name:'Password'}).pressSequentially("Password123")

    await page.getByRole("button", {name:'Submit'}).click()

    // 1. There should be an element which should have a text value as "Logged In Successfully"
    // 2. There should be an element which should contains a text value as "Congratulations student"
    // 3. Logout should be visible on the page


    // toHaveText("string") - It validates if an element have "string" as text value
    // toContainText("partialText") - It validates if an element contains "partialText" or not

    // toBeVisible() - Check if the element is visible on the page or not

    await expect.soft(page.locator("h1.post-title")).toHaveText("Logged In Successfully")
    await expect(page.locator("h1.post-title")).toContainText("Successfully")
    await expect(page.getByText("Log out", {exact:true})).toBeVisible()


})

