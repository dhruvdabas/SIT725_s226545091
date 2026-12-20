const { expect } = require('chai');
const app = require('../server');

describe('POST /calculate endpoint', () => {
  let server;
  let url;

  before((done) => {
    server = app.listen(0, '127.0.0.1', () => {
      url = `http://127.0.0.1:${server.address().port}/calculate`;
      done();
    });
    server.on('error', done);
  });

  after((done) => {
    server.close(done);
    server.closeAllConnections();
  });

  async function post(body) {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: typeof body === 'string' ? body : JSON.stringify(body)
    });
    return { status: response.status, body: await response.json() };
  }

  describe('valid behaviour', () => {
    it('returns 200 and the result as JSON', async () => {
      const { status, body } = await post({ operation: 'multiply', a: 6, b: 7 });
      expect(status).to.equal(200);
      expect(body).to.deep.equal({ operation: 'multiply', a: 6, b: 7, result: 42 });
    });
  });

  describe('invalid behaviour', () => {
    it('returns 400 for an unknown operation', async () => {
      const { status, body } = await post({ operation: 'power', a: 2, b: 3 });
      expect(status).to.equal(400);
      expect(body.error).to.equal('operation must be add, subtract, multiply or divide');
    });

    it('returns 400 when a number is missing', async () => {
      const { status, body } = await post({ operation: 'add', a: 5 });
      expect(status).to.equal(400);
      expect(body.error).to.equal('Please provide two valid numbers a and b');
    });

    it('returns 400 for dividing by zero', async () => {
      const { status, body } = await post({ operation: 'divide', a: 5, b: 0 });
      expect(status).to.equal(400);
      expect(body.error).to.equal('Cannot divide by zero');
    });

    it('returns 400 for broken JSON', async () => {
      const { status, body } = await post('{"operation": "add",');
      expect(status).to.equal(400);
      expect(body.error).to.equal('Invalid JSON body');
    });
  });

  describe('edge cases', () => {
    it('returns 400 for an empty body', async () => {
      const { status, body } = await post({});
      expect(status).to.equal(400);
      expect(body.error).to.equal('operation must be add, subtract, multiply or divide');
    });

    it('does not treat a built-in object property as an operation', async () => {
      const { status, body } = await post({ operation: 'constructor', a: 1, b: 2 });
      expect(status).to.equal(400);
      expect(body.error).to.equal('operation must be add, subtract, multiply or divide');
    });

    it('handles negative decimals', async () => {
      const { status, body } = await post({ operation: 'multiply', a: -2.5, b: 4 });
      expect(status).to.equal(200);
      expect(body.result).to.equal(-10);
    });
  });
});
