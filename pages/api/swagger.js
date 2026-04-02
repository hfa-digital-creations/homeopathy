import swaggerJsdoc from "swagger-jsdoc";
import path from "path";

export default function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  const options = {
    definition: {
      openapi: "3.0.0",
      info: {
        title: "AYUSH API",
        version: "1.0.0",
      },

      // 🔥 Add Security Scheme
      components: {
        securitySchemes: {
          BearerAuth: {
            type: "http",
            scheme: "bearer",
            bearerFormat: "JWT",
          },
        },
      },

      // 🔥 Apply Globally
      security: [
        {
          BearerAuth: [],
        },
      ],
    },

    apis: [path.join(process.cwd(), "pages/api/**/*.js")],
  };

  const spec = swaggerJsdoc(options);

  res.status(200).json(spec);
}