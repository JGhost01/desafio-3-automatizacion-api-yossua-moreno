import { test, expect } from '@playwright/test';

test.describe('POST /Addbook.php - Agregar libro', () => {
  test.beforeEach(async ({ request }) => {
    await request.get('GetBook.php?ID=warmup');
  });

  test('agrega un libro correctamente', async ({ request }) => {
    const libro = {
      name: 'Clean Code',
      isbn: 'cc' + Date.now(),
      aisle: '42',
      author: 'Robert Martin',
    };
    const id = libro.isbn + libro.aisle;

    const start = Date.now();
    const res = await request.post('Addbook.php', { data: libro });
    const elapsed = Date.now() - start;

    expect(res.status()).toBe(200);
    expect(await res.json()).toEqual({
      Msg: 'successfully added',
      ID: id,
    });
    expect(elapsed).toBeLessThan(500);

    await request.post('DeleteBook.php', { data: { ID: id } });
  });

  test('retorna 500 cuando aisle no es numérico', async ({ request }) => {
    const res = await request.post('Addbook.php', {
      data: {
        name: 'Libro inválido',
        isbn: 'inv' + Date.now(),
        aisle: 'abc',
        author: 'Prueba',
      },
    });

    expect(res.status()).toBe(500);
  });
});
