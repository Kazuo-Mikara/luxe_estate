import { createServer } from 'node:http';
import { createYoga, createSchema } from 'graphql-yoga';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';
import { config } from 'dotenv';
import path from 'node:path';

config({ path: path.resolve(process.cwd(), '../.env') });

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });


const typeDefs = /* GraphQL */ `
  type Property {
    id: Int!
    Address: String!
    Township: String!
    City: String!
    Country: String!
    FloorType: String!
    PropertyType: String!
    Bedrooms: Int!
    Bathrooms: Int!
    Area: String!
    Price: String!
    PriceUnit: String!
    Description: String!
    SpecialFeatures: String!
    Ownership: String!
    Image: String!
    Latitude: Float!
    Longitude: Float!
    FurnishingType: String!
    createdAt: String!
  }

  type Query {
    properties: [Property!]!
    property(id: Int!): Property
  }
`;

const resolvers = {
  Query: {
    properties: async () => {
      return await prisma.property.findMany();
    },
    property: async (_: any, { id }: { id: number }) => {
      return await prisma.property.findUnique({
        where: { id },
      });
    },
  },
  Property: {
    Price: (parent: any) => parent.Price.toString(),
    Latitude: (parent: any) => parseFloat(parent.Latitude.toString()),
    Longitude: (parent: any) => parseFloat(parent.Longitude.toString()),
    createdAt: (parent: any) => parent.createdAt.toISOString(),
  },
};

const yoga = createYoga({
  schema: createSchema({
    typeDefs,
    resolvers,
  }),
});

const server = createServer(yoga);

server.listen(4000, () => {
  console.info('Server is running on http://localhost:4000/graphql');
});