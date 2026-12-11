module.exports = {
  openapi: "3.0.3",
  info: {
    title: "SCI Mongo API",
    version: "1.0.0",
  },
  paths: {
    "/": {
      get: {
        summary: "Check whether the API is running",
        responses: {
          200: {
            description: "The API is running",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    message: { type: "string", example: "API is running" },
                  },
                },
              },
            },
          },
        },
      },
    },
    "/health": {
      get: {
        summary: "Check API health",
        responses: {
          200: {
            description: "The API is active",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    message: { type: "string", example: "API is active" },
                  },
                },
              },
            },
          },
        },
      },
    },
    "/api-docs.json": {
      get: {
        summary: "Get the OpenAPI documentation",
        responses: {
          200: { description: "OpenAPI document for this API" },
        },
      },
    },
    "/participants": {
      get: {
        summary: "Get all participants",
        responses: {
          200: {
            description: "List of participants",
            content: {
              "application/json": {
                schema: {
                  type: "array",
                  items: { $ref: "#/components/schemas/Participant" },
                },
              },
            },
          },
        },
      },
      post: {
        summary: "Create a participant",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/NewParticipant" },
            },
          },
        },
        responses: {
          201: {
            description: "Participant created",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Participant" },
              },
            },
          },
          500: { description: "Unable to create participant" },
        },
      },
    },
    "/participants/{id}": {
      put: {
        summary: "Update a participant",
        parameters: [{ $ref: "#/components/parameters/id" }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/NewParticipant" },
            },
          },
        },
        responses: {
          200: {
            description: "Participant updated",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Participant" },
              },
            },
          },
          404: { description: "Participant not found" },
          500: { description: "Unable to update participant" },
        },
      },
      delete: {
        summary: "Delete a participant",
        parameters: [{ $ref: "#/components/parameters/id" }],
        responses: {
          200: {
            description: "Participant deleted",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    message: { type: "string", example: "Deleted successfully" },
                  },
                },
              },
            },
          },
          404: { description: "Participant not found" },
          500: { description: "Unable to delete participant" },
        },
      },
    },
    "/likes": {
      get: {
        summary: "Get all likes",
        responses: {
          200: {
            description: "List of likes with populated participants",
            content: {
              "application/json": {
                schema: {
                  type: "array",
                  items: { $ref: "#/components/schemas/Like" },
                },
              },
            },
          },
          500: { description: "Unable to retrieve likes" },
        },
      },
    },
    "/likes/submit": {
      post: {
        summary: "Submit likes for a participant",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/SubmitLikes" },
            },
          },
        },
        responses: {
          201: {
            description: "Likes saved",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    message: { type: "string", example: "Likes saved" },
                    totalLikes: { type: "integer" },
                    matchesCreated: { type: "integer" },
                  },
                },
              },
            },
          },
          400: { description: "Invalid payload or likes are not allowed" },
          404: { description: "Participant or like target not found" },
          500: { description: "Unable to save likes" },
        },
      },
    },
    "/likes/deleteAll": {
      delete: {
        summary: "Delete all likes and matches",
        responses: {
          200: {
            description: "Likes and matches deleted",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    message: {
                      type: "string",
                      example: "All likes & matches deleted",
                    },
                  },
                },
              },
            },
          },
          500: { description: "Unable to delete likes and matches" },
        },
      },
    },
    "/likes/{id}": {
      delete: {
        summary: "Delete a like and its matches",
        parameters: [{ $ref: "#/components/parameters/id" }],
        responses: {
          200: {
            description: "Like deleted",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    message: { type: "string", example: "Like deleted" },
                  },
                },
              },
            },
          },
          404: { description: "Like not found" },
          500: { description: "Unable to delete like" },
        },
      },
    },
    "/matches": {
      get: {
        summary: "Get all matches",
        responses: {
          200: {
            description: "Matches with participant details",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    total: { type: "integer" },
                    matches: {
                      type: "array",
                      items: { $ref: "#/components/schemas/Match" },
                    },
                  },
                },
              },
            },
          },
          500: { description: "Unable to retrieve matches" },
        },
      },
      delete: {
        summary: "Delete all matches",
        responses: {
          200: {
            description: "Matches deleted",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    message: { type: "string", example: "All matches deleted" },
                  },
                },
              },
            },
          },
          500: { description: "Unable to delete matches" },
        },
      },
    },
    "/matches/generate": {
      post: {
        summary: "Generate matches from mutual likes",
        responses: {
          200: {
            description: "Matches generated",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    message: {
                      type: "string",
                      example: "Matches generated successfully",
                    },
                    totalCreated: { type: "integer" },
                  },
                },
              },
            },
          },
          500: { description: "Unable to generate matches" },
        },
      },
    },
  },
  components: {
    parameters: {
      id: {
        name: "id",
        in: "path",
        required: true,
        description: "MongoDB ObjectId",
        schema: { type: "string" },
      },
    },
    schemas: {
      Participant: {
        type: "object",
        properties: {
          _id: { type: "string" },
          fullName: { type: "string" },
          number: { type: "number" },
          address: { type: "string" },
          religion: { type: "string" },
          age: { type: "number" },
          gender: { type: "string", enum: ["M", "F"] },
          image: { type: "string" },
          createdAt: { type: "string", format: "date-time" },
          updatedAt: { type: "string", format: "date-time" },
        },
      },
      NewParticipant: {
        type: "object",
        required: ["fullName", "number", "gender"],
        properties: {
          fullName: { type: "string" },
          number: { type: "number" },
          address: { type: "string" },
          religion: { type: "string" },
          age: { type: "number" },
          gender: { type: "string", enum: ["M", "F"] },
          image: { type: "string" },
        },
      },
      Like: {
        type: "object",
        properties: {
          _id: { type: "string" },
          participantId: { $ref: "#/components/schemas/Participant" },
          fullName: { type: "string" },
          number: { type: "number" },
          gender: { type: "string", enum: ["M", "F"] },
          image: { type: "string" },
          address: { type: "string" },
          likes: {
            type: "array",
            items: { $ref: "#/components/schemas/Participant" },
          },
          createdAt: { type: "string", format: "date-time" },
          updatedAt: { type: "string", format: "date-time" },
        },
      },
      SubmitLikes: {
        type: "object",
        required: ["participantId", "likes"],
        properties: {
          participantId: {
            type: "string",
            description: "Participant MongoDB ObjectId",
          },
          likes: {
            type: "array",
            minItems: 1,
            maxItems: 4,
            items: {
              type: "string",
              description: "Target participant MongoDB ObjectId",
            },
          },
        },
      },
      Match: {
        type: "object",
        properties: {
          matchId: { type: "string" },
          participant1: { $ref: "#/components/schemas/Participant" },
          participant2: { $ref: "#/components/schemas/Participant" },
          createdAt: { type: "string", format: "date-time" },
        },
      },
    },
  },
};
