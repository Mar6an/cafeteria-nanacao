const request = require('supertest')
const app = require('../index')

describe('Prueba Cafetería Nanacao', () => {

  it('GET /cafes devuelve status 200 y al menos un café', async () => {
    const res = await request(app).get('/cafes')

    expect(res.status).toBe(200)
    expect(Array.isArray(res.body)).toBe(true)
    expect(res.body.length).toBeGreaterThan(0)
  })

  it('DELETE /cafes/:id inexistente devuelve 404', async () => {
    const res = await request(app).delete('/cafes/999')

    expect(res.status).toBe(404)
  })

  it('POST /cafes agrega un café y devuelve 201', async () => {
    const cafe = { id: 10, nombre: 'Café Test' }

    const res = await request(app)
      .post('/cafes')
      .send(cafe)

    expect(res.status).toBe(201)
  })

  it('PUT /cafes/:id con id distinto devuelve 400', async () => {
    const cafe = { id: 2, nombre: 'Modificado' }

    const res = await request(app)
      .put('/cafes/1')
      .send(cafe)

    expect(res.status).toBe(400)
  })

})
