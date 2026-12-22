// click - click()
// double click - dblclick()
// right click - click({button:'right'})
// Mouse Hover
// Scrolling
// drag and drop


import {test, expect} from '@playwright/test'

test("Handling Double click and right click", async function({page}){
    await page.goto("https://testautomationpractice.blogspot.com/")

    await expect(page.locator("#field2")).not.toHaveValue("Hello World!")

    await page.getByText("Copy Text", {exact:true}).dblclick()

    await expect(page.locator("#field2")).toHaveValue("Hello World!")

    await page.goto("https://demo.guru99.com/test/simple_context_menu.html")
      // Right click

    await page.getByText("right click me", {exact:true}).click({button:'right'})
    await page.getByText("Paste", {exact:true}).click()

     // double click 
    await page.getByText("Double-Click Me To See Alert", {exact:true}).dblclick()

    // Note: Playwright auto handles the alert/popup/dialog event

})