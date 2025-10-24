import swaggerJsdoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";
import express from "express";

const app = express();

const swaggerOptions = {
  swaggerDefinition: {
    openapi: "3.0.0",
    info: {
      title: "Orders API",
      version: "1.0.0",
      description: "API documentation for the Orders project"
    },
    servers: [
      {
        url: "http://localhost:4000/api"
      }
    ]
  },
  apis: ["./routes/**/*.js"] // Path to the API docs
};

const swaggerDocs = swaggerJsdoc(swaggerOptions);

const swaggerUiOptions = {
  swaggerOptions: {
    authAction: {
      basicAuth: {
        name: "basicAuth",
        schema: {
          type: "http",
          in: "header",
          name: "Authorization",
          description: "Basic Authentication"
        },
        value: "Basic " + Buffer.from("username:password").toString("base64")
      }
    }
  }
};

app.use(
  "/api-docs",
  swaggerUi.serve,
  swaggerUi.setup(swaggerDocs, swaggerUiOptions)
);

export default app;
