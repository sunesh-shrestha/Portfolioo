// Assignment 4 - E2E test for MyPortfolio
describe("MyPortfolio E2E", () => {
  it("loads the home page", () => {
    cy.visit("/");
    cy.contains("h1", "Sunesh Prasad Shrestha");
  });

  it("navigates through the main pages with the navbar", () => {
    cy.visit("/");
    cy.contains("a", "About Me").click();
    cy.url().should("include", "/about");

    cy.contains("a", "Projects").click();
    cy.url().should("include", "/projects");

    cy.contains("a", "Education").click();
    cy.url().should("include", "/education");

    cy.contains("a", "Services").click();
    cy.url().should("include", "/services");

    cy.contains("a", "Contact Me").click();
    cy.url().should("include", "/contact");
  });

  it("submits the contact form", () => {
    cy.visit("/contact");
    cy.get('input[name="firstname"]').type("Cypress");
    cy.get('input[name="lastname"]').type("Tester");
    cy.get('input[name="email"]').type("cypress@test.com");
    cy.get('textarea[name="message"]').type("Hello from my E2E test!");
    cy.get("button[type=submit]").click();
    cy.contains("Success! Your message has been saved.");
  });

  it("opens the sign in page", () => {
    cy.visit("/");
    cy.contains("a", "Sign In").click();
    cy.url().should("include", "/signin");
  });
});
