const request = require('supertest');
const app = require('../app');

describe('HealthGoal validation', () => {
  test('POST /api/health-goals - missing fields returns 400 with errors', async () => {
    const res = await request(app)
      .post('/api/health-goals')
      .send({ title: '', description: 'x', status: 'done' })
      .set('Accept', 'application/json');

    expect(res.statusCode).toBe(400);
    expect(res.body).toHaveProperty('message', 'Validation failed');
    expect(Array.isArray(res.body.errors)).toBe(true);
    // Expect at least one of the validation messages to be present
    expect(res.body.errors.length).toBeGreaterThan(0);
  });

  test('PUT /api/health-goals/:id - invalid id returns 400', async () => {
    const res = await request(app)
      .put('/api/health-goals/abc')
      .send({ title: 'Valid title', description: 'Valid description', status: 'in-progress' })
      .set('Accept', 'application/json');

    expect(res.statusCode).toBe(400);
    expect(res.body).toHaveProperty('message', 'Validation failed');
    expect(res.body.errors).toContain('id must be a positive integer');
  });

  test('PUT /api/health-goals/:id - invalid payload returns 400', async () => {
    // First create a valid resource to update
    const createRes = await request(app)
      .post('/api/health-goals')
      .send({ title: 'Goal A', description: 'A valid description', status: 'in-progress' })
      .set('Accept', 'application/json');

    expect(createRes.statusCode).toBe(201);
    const id = createRes.body.id;

    // Now attempt to update with invalid payload
    const updateRes = await request(app)
      .put(`/api/health-goals/${id}`)
      .send({ title: 'x', description: '', status: 'unknown' })
      .set('Accept', 'application/json');

    expect(updateRes.statusCode).toBe(400);
    expect(updateRes.body).toHaveProperty('message', 'Validation failed');
    expect(Array.isArray(updateRes.body.errors)).toBe(true);
    expect(updateRes.body.errors.length).toBeGreaterThan(0);
  });
});
