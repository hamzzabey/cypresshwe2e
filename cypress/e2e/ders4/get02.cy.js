describe("Api Testing- assertion", ()=>{

it("tc01_post isteği assertion", ()=>{


const rq ={
method:'post',
url:"https://httpbin.org/post",

body:{
name:"Mr.",
role:"QA",
age:30

},

failOnStatusCode: false 
    }

cy.request(rq).then((response)=>{

assert.equal(response.status,200);
expect(response.status).to.eq(200)
cy.log("response body:::::::::",JSON.stringify(response.body))
assert.equal(response.body.json.name,"Mr.");
expect(response.body.json.role,).to.eq("QA");
expect(response.body.json.).to.deep.eq("QA");({

name:"Mr.",
role:"QA",
age:30

});
expect(response.headers['content-type']).to.eq('application/json');
expect(response.headers['content-type']).to.include('application/json');

    }),

})
  })
  