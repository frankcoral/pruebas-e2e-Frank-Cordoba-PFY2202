describe("Horizonte Viajes - Pruebas E2E", () => {
  it("permite navegar desde Inicio y explorar los seis destinos", () => {
    cy.visit(Cypress.config("baseUrl"));

    cy.contains("h1", "Descubre el mundo con nuestra agencia de viajes").should(
      "be.visible",
    );

    cy.contains("a", "Explorar destinos").click();

    cy.hash().should("eq", "#/destinos");

    cy.contains("h1", "Descubre tu próximo destino").should("be.visible");

    cy.contains("6 destinos disponibles").should("be.visible");

    cy.get(".tarjeta-destino").should("have.length", 6);
  });

  it("permite seleccionar San Pedro de Atacama y consultar vuelos y hoteles", () => {
    cy.visit(Cypress.config("baseUrl"));

    cy.contains("a", "Explorar destinos").click();

    cy.contains(".tarjeta-destino", "San Pedro de Atacama")
      .contains("a", "Ver vuelos y hoteles")
      .click();

    cy.hash().should("eq", "#/destinos/dest-1");

    cy.contains("h1", "Viaja a San Pedro de Atacama").should("be.visible");

    cy.contains("h2", "Vuelos disponibles").should("be.visible");

    cy.get(
      'section[aria-labelledby="titulo-vuelos"] article.tarjeta-opcion',
    ).should("have.length", 2);

    cy.contains("h3", "LATAM").should("be.visible");
    cy.contains("h3", "JetSMART").should("be.visible");

    cy.contains("h2", "Hoteles disponibles").should("be.visible");

    cy.get(
      'section[aria-labelledby="titulo-hoteles"] article.tarjeta-opcion',
    ).should("have.length", 2);

    cy.contains("h3", "Hotel Desierto Estelar").should("be.visible");
    cy.contains("h3", "Refugio Valle de la Luna").should("be.visible");
  });

  it("muestra opciones agotadas en Buenos Aires y permite volver a destinos", () => {
    cy.visit(Cypress.config("baseUrl"));

    cy.contains("a", "Explorar destinos").click();

    cy.contains(".tarjeta-destino", "Buenos Aires")
      .contains("a", "Ver vuelos y hoteles")
      .click();

    cy.hash().should("eq", "#/destinos/dest-2");

    cy.contains("h1", "Viaja a Buenos Aires").should("be.visible");

    cy.contains("h3", "Sky Airline").should("be.visible");
    cy.contains("Vuelo agotado").should("be.visible");

    cy.contains("h3", "Suites Puerto Madero").should("be.visible");
    cy.contains("Hotel sin disponibilidad").should("be.visible");

    cy.contains("a", "Volver a destinos").click();

    cy.hash().should("eq", "#/destinos");

    cy.get(".tarjeta-destino").should("have.length", 6);
  });

  it("maneja un error temporal del servidor y recupera los destinos", () => {
    cy.visit(`${Cypress.config("baseUrl")}?escenario=500-una-vez#/destinos`);

    cy.hash().should("eq", "#/destinos");

    cy.get('[role="alert"]')
      .should("be.visible")
      .and(
        "contain",
        "El servicio de destinos no está disponible temporalmente.",
      );

    cy.contains("button", "Reintentar consulta").click();

    cy.contains("6 destinos disponibles").should("be.visible");

    cy.get(".tarjeta-destino").should("have.length", 6);

    cy.get('[role="alert"]').should("not.exist");
  });
});
