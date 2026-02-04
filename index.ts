import { defineConfig } from 'trailbase-wasm';
import { type Request, HttpHandler } from 'trailbase-wasm/http';

async function index(req: Request): Promise<string> {
  return JSON.stringify({
    status: 0,
    message: 'Hello, Trailbase!',
  });
}

export const { initEndpoint, incomingHandler, sqliteFunctionEndpoint } =
  defineConfig({
    httpHandlers: [HttpHandler.get('/', index)],
  });
