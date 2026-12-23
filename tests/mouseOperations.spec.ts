// click - click()
// double click - dblclick()
// right click - click({button:'right'})
// Mouse Hover - hover()
// Scrolling - scrollIntoViewIfNeeded()
// drag and drop - Locator.dragTo(Locator)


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

test("Handling mouse hover on an element", async ({page})=>{
  await page.goto("https://www.spicejet.com/")
  // hover() - Hover over on an element
  await page.getByText("Travel Policies", {exact:true}).hover()
  await expect(page.getByTestId("test-id-Baggage Information")).toHaveText("Baggage Information")

})

test("Handling scrolling on the page", async ({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")

    await page.getByText("Download Files", {exact:true}).scrollIntoViewIfNeeded()

    await page.getByText("Download Files", {exact:true}).click()

    await page.locator("#input2").scrollIntoViewIfNeeded()
    await page.locator("#input2").fill("Testing")
    await expect(page.locator("#input2")).toHaveValue("Testing")

    await page.locator("textarea#inputText").fill("Scroll Up")
    await expect(page.locator("textarea#inputText")).toHaveValue("Scroll Up")

})


test("Handling drag and drop", async ({page})=>{
  await page.goto("https://testautomationpractice.blogspot.com/")

  const sourceElement = page.locator("div#draggable")
  const targetElement = page.locator("div#droppable")

  // Locator.dragTo(Locator)

  // await sourceElement.dragTo(targetElement)

  await sourceElement.hover()
  await page.mouse.down()
  await targetElement.hover()
  await page.mouse.up()

  await expect(page.locator("div#droppable p")).toHaveText("Dropped!")

})

// fileupload
// dialog event
// popup event
// download event


