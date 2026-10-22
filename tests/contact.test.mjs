import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import { afterEach, beforeEach, test } from 'node:test'
import ts from 'typescript'

// Run isolated TypeScript modules with the installed compiler and mocked
// delivery/storage dependencies. No network or real credentials are used.
function loadModule(relativePath, mocks = {}) {
  const filename = fileURLToPath(new URL(relativePath, import.meta.url))
  const { outputText } = ts.transpileModule(readFileSync(filename, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, esModuleInterop: true },
  })
  const compiledModule = { exports: {} }
  const require = createRequire(filename)
  const resolve = name => Object.hasOwn(mocks, name) ? mocks[name] : require(name)
  new Function('require', 'module', 'exports', outputText)(resolve, compiledModule, compiledModule.exports)
  return compiledModule.exports
}

const contact = loadModule('../lib/contact.ts')
const emailModule = loadModule('../lib/contact-email.ts', { './contact': contact })
const validForm = { name: 'Alex Morgan', email: 'alex@example.com', subject: 'New project', message: 'Let’s build something useful.' }
const sender = 'Portfolio Contact <portfolio@example.com>'
const originalEnv = {}

beforeEach(() => {
  for (const key of ['RESEND_API_KEY', 'RESEND_FROM_EMAIL', 'MONGODB_URI']) originalEnv[key] = process.env[key]
  process.env.RESEND_API_KEY = 'test-key-not-a-real-credential'
  process.env.RESEND_FROM_EMAIL = sender
  delete process.env.MONGODB_URI
})

afterEach(() => {
  for (const [key, value] of Object.entries(originalEnv)) {
    if (value === undefined) delete process.env[key]
    else process.env[key] = value
  }
})

function createRoute({ deliveryError = null, throws = false, databaseFails = false } = {}) {
  const sent = []
  const stored = []
  const notifications = []
  class MockResend {
    emails = {
      send: async payload => {
        sent.push(payload)
        if (throws) throw new Error('Network unavailable')
        return deliveryError ? { data: null, error: deliveryError } : { data: { id: 'test-email-id' }, error: null }
      },
    }
  }
  const { POST } = loadModule('../app/api/contact/route.ts', {
    'next/server': { NextResponse: { json: (body, options) => Response.json(body, options) } },
    resend: { Resend: MockResend },
    '@/lib/contact-email': emailModule,
    '@/lib/connectDB': { default: async () => { if (databaseFails) throw new Error('Database unavailable') }, __esModule: true },
    '@/lib/models/Message': { default: { create: async body => { stored.push(body); return body } }, __esModule: true },
    '@/lib/socket': { SocketHandler: { emitNewMessage: value => notifications.push(value), emitNotification: value => notifications.push(value) } },
  })
  return { POST, sent, stored, notifications }
}

function request(body = validForm) {
  return new Request('http://localhost/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
}

test('email payload uses the new recipient and the visitor as Reply-To', () => {
  const payload = emailModule.buildContactEmail(validForm, sender)
  assert.deepEqual(payload.to, ['lloydsmatare@gmail.com'])
  assert.equal(payload.from, sender)
  assert.equal(payload.replyTo, validForm.email)
  assert.match(payload.text, /Let’s build/)
})

test('HTML content escapes visitor input', () => {
  const payload = emailModule.buildContactEmail({ ...validForm, name: '<script>alert("x")</script>', message: '<a href="bad">Hello & goodbye</a>' }, sender)
  assert.ok(!payload.html.includes('<script>'))
  assert.ok(!payload.html.includes('<a href="bad">'))
  assert.match(payload.html, /&lt;script&gt;/)
  assert.match(payload.html, /Hello &amp; goodbye/)
})

test('validation rejects empty fields, invalid email, oversized content and header newlines', () => {
  for (const invalid of [{ name: '  ' }, { email: 'invalid' }, { subject: 'Hello\r\nBcc: another@example.com' }, { message: 'x'.repeat(5001) }]) {
    assert.equal(emailModule.contactSchema.safeParse({ ...validForm, ...invalid }).success, false)
  }
})

test('valid submission sends exactly one owner notification without a database', async () => {
  const { POST, sent, stored } = createRoute()
  const response = await POST(request())
  assert.equal(response.status, 200)
  assert.deepEqual(await response.json(), { success: true })
  assert.equal(sent.length, 1)
  assert.deepEqual(sent[0].to, [contact.CONTACT_EMAIL])
  assert.equal(stored.length, 0)
})

test('malformed JSON and invalid fields never call Resend', async () => {
  const { POST, sent } = createRoute()
  const malformed = new Request('http://localhost/api/contact', { method: 'POST', body: '{' })
  assert.equal((await POST(malformed)).status, 400)
  assert.equal((await POST(request({ ...validForm, email: 'invalid' }))).status, 400)
  assert.equal(sent.length, 0)
})

test('missing sender or key returns a configuration error before sending', async () => {
  const { POST, sent } = createRoute()
  delete process.env.RESEND_FROM_EMAIL
  assert.equal((await POST(request())).status, 503)
  process.env.RESEND_FROM_EMAIL = sender
  delete process.env.RESEND_API_KEY
  assert.equal((await POST(request())).status, 503)
  assert.equal(sent.length, 0)
})

test('Resend rejection and network failure return errors without storing messages', async () => {
  process.env.MONGODB_URI = 'mock-database'
  for (const options of [{ deliveryError: { name: 'validation_error' } }, { throws: true }]) {
    const { POST, stored } = createRoute(options)
    assert.equal((await POST(request())).status, 502)
    assert.equal(stored.length, 0)
  }
})

test('database failure does not report an accepted email as failed', async () => {
  process.env.MONGODB_URI = 'mock-database'
  const { POST, sent } = createRoute({ databaseFails: true })
  assert.equal((await POST(request())).status, 200)
  assert.equal(sent.length, 1)
})

test('database storage and admin notifications still work after email acceptance', async () => {
  process.env.MONGODB_URI = 'mock-database'
  const { POST, sent, stored, notifications } = createRoute()
  assert.equal((await POST(request())).status, 200)
  assert.equal(sent.length, 1)
  assert.deepEqual(stored, [validForm])
  assert.equal(notifications.length, 2)
})
