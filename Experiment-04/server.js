const express = require("express");
const { graphqlHTTP } = require("express-graphql");
const { buildSchema } = require("graphql");

const app = express();

const schema = buildSchema(`
    type Query {
        hello: String
        course: String
    }
`);

const root = {
    hello: () => "Hello Gavish! Welcome to GraphQL.",
    course: () => "Full Stack Development"
};

app.use("/graphql", graphqlHTTP({
    schema: schema,
    rootValue: root,
    graphiql: true
}));

app.listen(4000, () => {
    console.log("GraphQL server running at http://localhost:4000/graphql");
});
