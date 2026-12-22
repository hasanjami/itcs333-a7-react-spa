import { http, HttpResponse } from 'msw';

let items = [
  { id: 1, name: 'Notebook', price: 3.5 },
  { id: 2, name: 'Pen', price: 1.25 },
];

let nextId = 3;

export const handlers = [
  http.get('/api/items', () => HttpResponse.json(items)),
  http.post('/api/items', async ({ request }) => {
    const body = await request.json();
    const name = typeof body.name === 'string' ? body.name.trim() : '';

    if (!name) {
      return HttpResponse.json({ error: 'Name is required' }, { status: 400 });
    }

    const item = {
      id: nextId,
      name,
      price: typeof body.price === 'number' ? body.price : 0,
    };
    nextId += 1;
    items = [...items, item];
    return HttpResponse.json(item, { status: 201 });
  }),
];
