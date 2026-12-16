import assert            from 'node:assert/strict'
import { randomUUID }    from 'node:crypto'
import { it }            from 'node:test'

import { KetoRelations } from '../../relations.js'

const read = process.env.KETO_TEST_READ_URL
const write = process.env.KETO_TEST_WRITE_URL

it(
  'keeps choices, competing replies and discussions separate and revokes a selection',
  {
    skip: !read && !write ? 'requires an isolated Keto instance' : false,
  },
  async (t) => {
    assert.ok(read && write)
    for (const address of [read, write]) {
      const url = new URL(address)
      assert.equal(url.protocol, 'http:')
      assert.ok(['127.0.0.1', '[::1]', 'localhost', 'keto'].includes(url.hostname))
      assert.equal(url.pathname, '/')
      assert.equal(url.username + url.password + url.search + url.hash, '')
    }
    const id = `serenity:${randomUUID()}:`
    const check = async (
      namespace: string,
      object: string,
      relation: string,
      subject: string,
      expected: boolean
    ) => {
      const target = new URL('/relation-tuples/check', read)
      target.search = new URLSearchParams({
        namespace,
        object: id + object,
        relation,
        subject_id: id + subject,
      }).toString()
      const response = await fetch(target, { redirect: 'error', signal: AbortSignal.timeout(3000) })
      assert.equal(
        response.status,
        expected ? 200 : 403,
        `${namespace}:${object}#${relation} for ${subject}`
      )
      assert.deepEqual(await response.json(), { allowed: expected })
    }
    const tuple = (
      namespace: string,
      object: string,
      relation: string,
      subject: string | { namespace: string; object: string }
    ) => ({
      namespace,
      object: id + object,
      relation,
      ...(typeof subject === 'string'
        ? { subject_id: id + subject }
        : { subject_set: { namespace: subject.namespace, object: id + subject.object } }),
    })
    const chosen = tuple('Project', 'job', 'selected', 'first')
    const relations = [
      tuple('Marketplace', 'platform', 'customers', 'buyer'),
      ...['buyer', 'first', 'second'].map((subject) =>
        tuple('Marketplace', 'platform', 'specialists', subject)),
      tuple('Project', 'job', 'marketplace', { namespace: 'Marketplace', object: 'platform' }),
      tuple('Project', 'job', 'owner', 'buyer'),
      chosen,
      ...['first', 'second'].flatMap((subject) => [
        tuple('Reply', subject, 'project', { namespace: 'Project', object: 'job' }),
        tuple('Reply', subject, 'author', subject),
        tuple('Discussion', subject, 'participants', subject),
        tuple('Discussion', subject, 'participants', 'buyer'),
      ]),
    ]
    const apply = async (action: 'delete' | 'insert', tuples: typeof relations) => {
      const result = await fetch(new URL('/admin/relation-tuples', write), {
        method: 'PATCH',
        headers: { 'content-type': 'application/json' },
        redirect: 'error',
        body: JSON.stringify(
          tuples.map((relationTuple) => ({ action, relation_tuple: relationTuple }))
        ),
        signal: AbortSignal.timeout(5000),
      })
      assert.ok(result.ok, `Keto ${action}: ${result.status}`)
    }
    await apply('insert', relations)
    t.after(async () => apply('delete', relations))
    await Promise.all([
      check('Marketplace', 'platform', 'createProject', 'buyer', true),
      check('Marketplace', 'platform', 'createProject', 'first', false),
      check('Project', 'job', 'choose', 'buyer', true),
      check('Project', 'job', 'choose', 'first', false),
      check('Project', 'job', 'choose', 'other', false),
      check('Project', 'job', 'edit', 'other', false),
      check('Project', 'job', 'reply', 'buyer', false),
      check('Project', 'job', 'reply', 'first', true),
      check('Project', 'job', 'reply', 'other', false),
      check('Project', 'job', 'respond', 'first', true),
      check('Project', 'job', 'respond', 'second', false),
      check('Reply', 'first', 'read', 'buyer', true),
      check('Reply', 'first', 'read', 'first', true),
      check('Reply', 'second', 'read', 'first', false),
      check('Reply', 'first', 'read', 'second', false),
      check('Discussion', 'first', 'send', 'buyer', true),
      check('Discussion', 'second', 'read', 'buyer', true),
      check('Discussion', 'first', 'send', 'first', true),
      check('Discussion', 'second', 'send', 'first', false),
      check('Discussion', 'first', 'read', 'second', false),
      check('Discussion', 'first', 'read', 'other', false),
    ])
    const previous = process.env
    process.env = { ...previous, KETO_READ_URL: read, KETO_WRITE_URL: write }
    t.after(() => {
      process.env = previous
    })
    const client = new KetoRelations()
    const member = {
      namespace: 'Marketplace' as const,
      object: `${id}platform`,
      relation: 'customers',
      subject_id: `${id}buyer`,
    }
    await client.replace([member])
    await client.replace([member])
    assert.equal(
      await client.allows('Marketplace', member.object, 'createProject', `${id}buyer`),
      true
    )
    assert.equal(
      await client.allows('Marketplace', member.object, 'offerService', `${id}buyer`),
      false
    )
    await check('Marketplace', 'platform', 'offerService', 'first', true)
    await client.replace([
      { namespace: 'Project', object: `${id}job`, relation: 'owner', subject_id: `${id}buyer` },
    ])
    await check('Project', 'job', 'reply', 'first', false)
    await check('Reply', 'second', 'read', 'buyer', true)
    await check('Discussion', 'first', 'send', 'first', true)
    await check('Project', 'job', 'respond', 'first', false)
  }
)
