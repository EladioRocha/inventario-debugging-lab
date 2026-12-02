import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request = require('supertest');
import { AppModule } from '../src/app.module';

describe('Salidas de inventario (e2e)', () => {
  let app: INestApplication;

  beforeEach(async () => {
    const testingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = testingModule.createNestApplication();
    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  function withdraw(key: string, quantity = 3) {
    return request(app.getHttpServer())
      .post('/inventory/withdrawals')
      .set('Idempotency-Key', key)
      .send({ quantity })
      .expect(201);
  }

  function snapshot() {
    return request(app.getHttpServer()).get('/inventory').expect(200);
  }

  it('aplica una sola vez el reintento con la misma clave', async () => {
    const first = await withdraw('salida-001');
    const retry = await withdraw('salida-001');
    const state = await snapshot();

    expect(state.body).toEqual({ stock: 7, movements: [first.body] });
    expect(retry.body).toEqual(first.body);
  });

  it('aplica dos salidas legítimas con claves diferentes', async () => {
    const first = await withdraw('salida-001');
    const second = await withdraw('salida-002');
    const state = await snapshot();

    expect(first.body.stock).toBe(7);
    expect(second.body.stock).toBe(4);
    expect(first.body.id).not.toBe(second.body.id);
    expect(state.body).toEqual({
      stock: 4,
      movements: [first.body, second.body],
    });
  });
});
