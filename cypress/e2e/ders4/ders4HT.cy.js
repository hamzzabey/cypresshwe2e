describe('PokéAPI Tests', () => {
  const baseUrl = 'https://pokeapi.co/api/v2';

  it('GET Pokemon 1 and check name', () => {
    cy.request(`${baseUrl}/pokemon/1`).then(response => {
      // Yanıt kodunu kontrol et
      expect(response.status).to.eq(200);

      // name alanını kontrol et
      expect(response.body.name).to.eq('bulbasaur');

      // id alanını kontrol et
      expect(response.body.id).to.eq(1);
    });
  });
});
it('Check Pokemon 1 types', () => {
   const baseUrl = 'https://pokeapi.co/api/v2'; 
  cy.request(`${baseUrl}/pokemon/1`).then(response => {
    const types = response.body.types.map(t => t.type.name);
    expect(types).to.include('grass');
    expect(types).to.include('poison');
  });
});

describe('PokéAPI Tests', () => {
  const baseUrl = 'https://pokeapi.co/api/v2';

  it('GET Pokémon with ID 2', () => {
    cy.request(`${baseUrl}/pokemon/2`).then((response) => {
      // Status kodu kontrolü
      expect(response.status).to.eq(200);

      // Yanıt gövdesini konsola yazdır
      console.log(response.body);

      // Örnek: Pokémon adı
      expect(response.body.name).to.eq('ivysaur');

      // Örnek: Pokémon ağırlığı
      console.log('Weight:', response.body.weight);

      // Örnek: İlk type
      console.log('First Type:', response.body.types[0].type.name);
    });
  });
});

it('GET random Pokémon', () => {
   const baseUrl = 'https://pokeapi.co/api/v2';  
  const randomId = Math.floor(Math.random() * 151) + 1; // 1-151
  cy.request(`${baseUrl}/pokemon/${randomId}`).then((response) => {
    expect(response.status).to.eq(200);
    console.log('Random Pokémon:', response.body.name);
  });
});

it('Check Bulbasaur weight', () => {
  cy.request('https://pokeapi.co/api/v2/pokemon/1/').then(response => {
    assert.equal(response.status, 200); // yanıt başarılı mı
    assert.equal(response.body.name, 'bulbasaur'); // isim doğru mu
    assert.isNumber(response.body.weight); // weight bir sayı mı
    assert.isAbove(response.body.weight, 0); // weight sıfırdan büyük mü
  });
});