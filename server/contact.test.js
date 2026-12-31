import test from 'node:test'
import assert from 'node:assert/strict'
import express from 'express'
import contact from './routes/contact.js'
import Message from './models/Message.js'

test('contact only accepts validated submissions and never lists messages', async t => {
  const app = express()
  app.use(express.json(), contact)
  const server = app.listen(0, '127.0.0.1')
  await new Promise(resolve => server.once('listening', resolve))
  t.after(() => server.close())
  const url = 'http://127.0.0.1:' + server.address().port
  const create = t.mock.method(Message, 'create', async () => ({}))
  assert.equal((await fetch(url)).status, 404)
  const valid = { name: 'Test', email: 'test@example.org', message: 'Hello' }
  const send = body => fetch(url, { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(body) })
  for (const change of [{email:'invalid'}, {name:42}, {message:' '}, {message:'x'.repeat(2001)}]) {
    assert.equal((await send({...valid,...change})).status, 400)
  }
  assert.equal(create.mock.callCount(), 0)
  const result = await send(valid)
  assert.equal(result.status, 201)
  assert.deepEqual(await result.json(), {ok:true})
  assert.deepEqual(create.mock.calls[0].arguments[0], valid)
})
