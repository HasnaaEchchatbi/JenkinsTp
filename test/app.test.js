const request = require('supertest');
const app = require('../server'); // Importe votre application

describe('Test de la calculatrice', () => {
    test('Addition de 2 + 3 doit donner 5', async () => {
        const res = await request(app).get('/add/2/3');
        expect(res.statusCode).toBe(200);
        expect(res.body.result).toBe(5);
    });

    test('Division par zéro doit donner une erreur', async () => {
        const res = await request(app).get('/divide/4/0');
        expect(res.statusCode).toBe(400);
        expect(res.body.error).toBe("Division by zero");
    });
});