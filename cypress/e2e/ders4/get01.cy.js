describe("Api Testing", ()=>{

  })  

it("tc01_get isteği", ()=>{

    cy.request("https://httpbin.org/get").then((response)=>{

assert.equal(response.status,200);
expect(response.status).to.eq(200)

    })


});



describe("Api Testing", ()=>{

it("tc02_get isteği", ()=>{


const rq ={
method:'get',
url:"https://httpbin.org/get",
failOnStatusCode: false 
    }

    cy.request(rq).then((response)=>{

assert.equal(response.status,200);
expect(response.status).to.eq(200)
console.log("response ::::::::",response)
cy.log("response:::::::::",JSON.stringify(response))
cy.log("response body:::::::::",JSON.stringify(response.body))
cy.log("response headers:::::::::",JSON.stringify(response.headers))
cy.log("response status:::::::::",JSON.stringify(response.status))
cy.log("response statusText:::::::::",JSON.stringify(response.statusText))
cy.log("response duration:::::::::",JSON.stringify(response.duration))


    })

})


it("tc03_get isteği QA", ()=>{


const rq ={
method:'get',
url:"https://httpbin.org/get",
qs:{
    id:"1",
    name:"Mr"
    
},

failOnStatusCode: false 

    }

    cy.request(rq).then((response)=>{

assert.equal(response.status,200);
expect(response.status).to.eq(200)
cy.log("response body:::::::::",JSON.stringify(response.body))

    })

})

it("tc04_post isteği body", ()=>{


const rq ={
method:'post',
url:"https://httpbin.org/post",
body:{
    name:"Mr",
    role:"QA",
    age:"30"
    
},

failOnStatusCode: false 

    }

    cy.request(rq).then((response)=>{

assert.equal(response.status,200);
expect(response.status).to.eq(200)
cy.log("response body:::::::::",JSON.stringify(response.body))

    })

})




it("tc05_post isteği body", ()=>{

    const body ={
    name:"Mr",
    role:"QA",
    age:"30"

    }

const rq ={
method:'post',
url:"https://httpbin.org/post",
body:body, 

failOnStatusCode: false 

    }

    cy.request(rq).then((response)=>{

assert.equal(response.status,200);
expect(response.status).to.eq(200)
cy.log("response body:::::::::",JSON.stringify(response.body))

    })

})

})
it("tc06_post isteği body", ()=>{

    const body ={
    name:"Mr",
    role:"QA",
    age:"30"

    }


const rq ={
method:'post',
url:"https://httpbin.org/post",
body:body,
headers:{
'Content-Type':"application/json",
'Connection':"keep-alive"

},
failOnStatusCode: false 

    }

    cy.request(rq).then((response)=>{

assert.equal(response.status,200);
expect(response.status).to.eq(200)
cy.log("response body:::::::::",JSON.stringify(response.body))

    })

})

