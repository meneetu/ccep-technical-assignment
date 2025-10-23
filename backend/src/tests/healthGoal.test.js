const request = require('supertest');
const app = require('../app');

describe('Health Goal API', () => {
    let healthGoalId;

    it('should create a new health goal', async () => {
        const res = await request(app)
            .post('/api/health-goals')
            .send({
                title: 'Lose Weight',
                description: 'Aim to lose 5 kg in 3 months',
                status: 'in-progress'
            });
        expect(res.statusCode).toEqual(201);
        expect(res.body).toHaveProperty('id');
        healthGoalId = res.body.id; 
    });

    it('should retrieve all health goals', async () => {
        const res = await request(app).get('/api/health-goals');
        expect(res.statusCode).toEqual(200);
        expect(Array.isArray(res.body)).toBeTruthy();
    });

    it('should update a health goal', async () => {
        const res = await request(app)
            .put(`/api/health-goals/${healthGoalId}`)
            .send({
                title: 'Lose Weight',
                description: 'Aim to lose 7 kg in 3 months',
                status: 'in-progress'
            });
        expect(res.statusCode).toEqual(200);
        expect(res.body).toHaveProperty('id', healthGoalId);
    });

    it('should delete a health goal', async () => {
        const res = await request(app).delete(`/api/health-goals/${healthGoalId}`);
        expect(res.statusCode).toEqual(204);
    });
});