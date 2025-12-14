const express = require('express')
const fs = require('fs')
const app = express()

app.use(express.json())

const leerCafes = () => {
  const data = fs.readFileSync('cafes.json', 'utf8')
  return JSON.parse(data)
}

const escribirCafes = (cafes) => {
  fs.writeFileSync('cafes.json', JSON.stringify(cafes, null, 2))
}

/* GET */
app.get('/cafes', (req, res) => {
  const cafes = leerCafes()
  res.status(200).json(cafes)
})

/* POST */
app.post('/cafes', (req, res) => {
  const cafes = leerCafes()
  const nuevoCafe = req.body

  cafes.push(nuevoCafe)
  escribirCafes(cafes)

  res.status(201).json(cafes)
})

/* PUT */
app.put('/cafes/:id', (req, res) => {
  const { id } = req.params
  const cafe = req.body

  if (Number(id) !== cafe.id) {
    return res.status(400).send('ID no coincide')
  }

  const cafes = leerCafes()
  const index = cafes.findIndex(c => c.id === cafe.id)

  cafes[index] = cafe
  escribirCafes(cafes)

  res.status(200).json(cafes)
})

/* DELETE */
app.delete('/cafes/:id', (req, res) => {
  const { id } = req.params
  const cafes = leerCafes()

  const index = cafes.findIndex(c => c.id === Number(id))

  if (index === -1) {
    return res.status(404).send('Café no encontrado')
  }

  cafes.splice(index, 1)
  escribirCafes(cafes)

  res.status(200).json(cafes)
})

app.listen(3000, () => {
  console.log('Servidor Nanacao en http://localhost:3000')
})

module.exports = app
