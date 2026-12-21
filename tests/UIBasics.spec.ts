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

test("Handling radio button and checkbox", async ({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")

    // click() -  Click on an element
    // check() - It validates if the element is already checked/selected, 
    // if it is not selected then it click on the element
    
    // uncheck() - It validates if the element is not already checked/selected, 
    // if it is selected then it click on the element


    await page.getByRole("radio", {name:'Female'}).click()
    // toBeChecked() - Which validates if the element is checked or not
    await expect(page.getByRole("radio", {name:'Female'})).toBeChecked()

    await page.getByRole('checkbox', {name:'Monday'}).check()
    await expect(page.getByRole('checkbox', {name:'Monday'})).toBeChecked()

    await page.getByRole('checkbox', {name:'Monday'}).uncheck()
    await expect(page.getByRole('checkbox', {name:'Monday'})).not.toBeChecked()

    // Write the logic to click on all the checkboxes
    // count() - Which will return the total number of matching element

})


// get the text value of an element/multiple elements

test("Get the text from an element", async ({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    // textContent() - return the text value from the matching element even
    // if the element is not visible on the page

    // innerText() - return the text value only from visible element on the page



    const text = await page.locator("h1.title").textContent()
    console.log(text)

    // allTextContents()
    // allInnerTexts()

    const allTexts = await page.locator("h2.title").allInnerTexts()
    console.log(allTexts)
    
    

})

