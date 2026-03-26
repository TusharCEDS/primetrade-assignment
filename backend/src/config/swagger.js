const swaggerDocument = {
  openapi: "3.0.0",
  info: {
    title: "PrimeTrade API",
    version: "1.0.0",
    description: "REST API with Authentication & Role-Based Access",
  },
  components: {
    securitySchemes: {
      bearerAuth: {
        type: "http",
        scheme: "bearer",
        bearerFormat: "JWT",
      },
    },
  },
  paths: {
    "/api/v1/auth/register": {
      post: {
        summary: "Register a new user",
        tags: ["Auth"],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["name", "email", "password"],
                properties: {
                  name: { type: "string", example: "Aashu" },
                  email: { type: "string", example: "aashu@gmail.com" },
                  password: { type: "string", example: "123456" },
                },
              },
            },
          },
        },
        responses: {
          200: { description: "User registered successfully" },
          400: { description: "Validation error or email already exists" },
        },
      },
    },
    "/api/v1/auth/login": {
      post: {
        summary: "Login a user",
        tags: ["Auth"],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["email", "password"],
                properties: {
                  email: { type: "string", example: "aashu@gmail.com" },
                  password: { type: "string", example: "123456" },
                },
              },
            },
          },
        },
        responses: {
          200: { description: "Login successful, returns JWT token" },
          400: { description: "Invalid credentials" },
        },
      },
    },
    "/api/v1/tasks": {
      post: {
        summary: "Create a new task",
        tags: ["Tasks"],
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["title"],
                properties: {
                  title: { type: "string", example: "My first task" },
                  description: { type: "string", example: "Task description" },
                  status: { type: "string", enum: ["pending", "in-progress", "completed"], example: "pending" },
                  priority: { type: "string", enum: ["low", "medium", "high"], example: "high" },
                },
              },
            },
          },
        },
        responses: {
          201: { description: "Task created successfully" },
          401: { description: "Unauthorized" },
        },
      },
      get: {
        summary: "Get all tasks for logged in user",
        tags: ["Tasks"],
        security: [{ bearerAuth: [] }],
        responses: {
          200: { description: "Tasks retrieved successfully" },
          401: { description: "Unauthorized" },
        },
      },
    },
    "/api/v1/tasks/{id}": {
      get: {
        summary: "Get a task by ID",
        tags: ["Tasks"],
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: "id", in: "path", required: true, schema: { type: "string" } },
        ],
        responses: {
          200: { description: "Task retrieved successfully" },
          404: { description: "Task not found" },
          401: { description: "Unauthorized" },
        },
      },
      put: {
        summary: "Update a task",
        tags: ["Tasks"],
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: "id", in: "path", required: true, schema: { type: "string" } },
        ],
        requestBody: {
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  title: { type: "string" },
                  description: { type: "string" },
                  status: { type: "string", enum: ["pending", "in-progress", "completed"] },
                  priority: { type: "string", enum: ["low", "medium", "high"] },
                },
              },
            },
          },
        },
        responses: {
          200: { description: "Task updated successfully" },
          404: { description: "Task not found" },
          403: { description: "Forbidden" },
        },
      },
      delete: {
        summary: "Delete a task",
        tags: ["Tasks"],
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: "id", in: "path", required: true, schema: { type: "string" } },
        ],
        responses: {
          200: { description: "Task deleted successfully" },
          404: { description: "Task not found" },
          403: { description: "Forbidden" },
        },
      },
    },
  },
};

module.exports = swaggerDocument;