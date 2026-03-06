const request = require('supertest');
const app = require('../../src/server');
const { prisma } = require('../../src/lib/prisma');

describe('API Tests: Auth', () => {

    const testUser = {
        email: 'testjs@example.com',
        password: 'password123'
    };

    beforeAll(async () => {
        // Attempt to delete test user if exists
        await prisma.user.deleteMany({
            where: { email: testUser.email }
        });
    });

    afterAll(async () => {
        // Cleanup
        await prisma.user.deleteMany({
            where: { email: testUser.email }
        });
        // disconnect Prisma after tests
        await prisma.$disconnect();
    });

    it('POST /auth/register - success', async () => {
        const response = await request(app)
            .post('/auth/register')
            .send(testUser);

        expect(response.status).toBe(201);
        expect(response.body).toHaveProperty('message', 'User registered successfully');
        expect(response.body.user).toHaveProperty('email', testUser.email);
        expect(response.body.user).toHaveProperty('id');
    });

    it('POST /auth/login - success', async () => {
        const response = await request(app)
            .post('/auth/login')
            .send(testUser);

        expect(response.status).toBe(200);
        expect(response.body).toHaveProperty('message', 'Login successful');
        expect(response.body).toHaveProperty('token');
        expect(response.body.user).toHaveProperty('email', testUser.email);
    });

    it('GET /tasks - fail without token', async () => {
        const response = await request(app)
            .get('/tasks');

        expect(response.status).toBe(401);
        expect(response.body).toHaveProperty('error');
    });
});
