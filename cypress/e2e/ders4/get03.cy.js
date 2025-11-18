describe("Api Testing", ()=>{

it("tc03_get isteği QA", ()=>{

const rq ={
method:'get',
url:"https://httpbin.org/get",


failOnStatusCode: false 
    }

    cy.request(rq).then((response)=>{

assert.equal(response.status,200);
expect(response.status).to.eq(200)
assert.equal('https://httpbin.org/get', response.body['url']);
assert.equal('application/json',response.headers['content-type'])

    });

});
})