describe('PokeAPI Tests', () => {

  const baseUrl = 'https://pokeapi.co/api/v2';

  // 1. GET - Tüm Pokémon listesi (limit ile)
  it('İlk 20 pokemonu al', () => {
    cy.request({
      method: 'GET',
      url: `${baseUrl}/pokemon`,
      qs: { limit: 20 } // query parametre: kaç tane dönecek
    }).then(response => {
      assert.equal(response.status, 200);
      assert.isArray(response.body.results);
      assert.lengthOf(response.body.results, 20);
    });
  });

  // 2. GET - Tek bir Pokémon (id=1)
  it('GET Pokémon by ID', () => {
    cy.request(`${baseUrl}/pokemon/1`).then(response => {
      assert.equal(response.status, 200);
      assert.equal(response.body.id, 1);
      assert.exists(response.body.name);
      assert.exists(response.body.weight);
    });
  });

  // 3. GET - Rastgele Pokémon ID ile test
  it('GET random Pokémon', () => {
    const randomId = Math.floor(Math.random() * 1010) + 1; // 1-1010 arası ID
    cy.request(`${baseUrl}/pokemon/${randomId}`).then(response => {
      assert.equal(response.status, 200);
      assert.exists(response.body.name);
      assert.exists(response.body.height);
      assert.exists(response.body.weight);
    });
  });

  // 4. GET - Query parametre ile limit ve offset
  it('GET Pokémon with limit and offset', () => {
    cy.request({
      method: 'GET',
      url: `${baseUrl}/pokemon`,
      qs: { limit: 10, offset: 20 }
    }).then(response => {
      assert.equal(response.status, 200);
      assert.isArray(response.body.results);
      assert.lengthOf(response.body.results, 10);
    });
  });

  // 5. GET - Pokémon by name
  it('GET Pokémon by name', () => {
    cy.request(`${baseUrl}/pokemon/pikachu`).then(response => {
      assert.equal(response.status, 200);
      assert.equal(response.body.name, 'pikachu');
      assert.exists(response.body.id);
    });
  });

  // 6. Header testi - User-Agent gönder
  it('GET Pokémon with custom User-Agent', () => {
    cy.request({
      method: 'GET',
      url: `${baseUrl}/pokemon/1`,
      headers: { 'User-Agent': 'Cypress-Test' }
    }).then(response => {
      assert.equal(response.status, 200);
      assert.exists(response.body.name);
    });
  });

  // 7. Response body key kontrolü
  it('Response body should have expected keys', () => {
    cy.request(`${baseUrl}/pokemon/1`).then(response => {
      assert.containsAllKeys(response.body, ['id', 'name', 'height', 'weight', 'types']);
    });
  });

  // 8. Pokémon type bilgisi kontrolü
  it('Check Pokémon type', () => {
    cy.request(`${baseUrl}/pokemon/25`).then(response => { // Pikachu
      assert.equal(response.status, 200);
      assert.isArray(response.body.types);
      assert.equal(response.body.types[0].type.name, 'electric');
    });
  });

  // 9. Response time testi
  it('Check response time', () => {
    cy.request(`${baseUrl}/pokemon/1`).then(response => {
      assert.isBelow(response.duration, 1000); // 1 saniyeden kısa olmalı
    });
  });

  // 10. GET - Pokémon species bilgisi
  it('GET Pokémon species', () => {
    cy.request(`${baseUrl}/pokemon-species/1`).then(response => {
      assert.equal(response.status, 200);
      assert.exists(response.body.name);
      assert.exists(response.body.base_happiness);
    });
  });

});