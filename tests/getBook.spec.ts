import { test, expect } from '@playwright/test';

test.describe('GET /GetBook.php - Obtener libro', () => {
  test.beforeEach(async ({ request }) => {
    await request.get('GetBook.php?ID=warmup');
  });

  test('obtiene un libro existente por ID', async ({ request }) => {
    const libro = {
      name: 'El Principito',
      isbn: 'ep' + Date.now(),
      aisle: '43',
      author: 'Antoine de Saint-Exupery',
    };
    const id = libro.isbn + libro.aisle;

    await request.post('Addbook.php', { data: libro });

    const start = Date.now();
    const res = await request.get(`GetBook.php?ID=${id}`);
    const elapsed = Date.now() - start;

    expect(res.status()).toBe(200);
    expect(await res.json()).toEqual([
      {
        book_name: libro.name,
        isbn: libro.isbn,
        aisle: libro.aisle,
        author: libro.author,
      },
    ]);
    expect(elapsed).toBeLessThan(500);

    await request.post('DeleteBook.php', { data: { ID: id } });
  });

  test('retorna 404 cuando el libro no existe', async ({ request }) => {
    const res = await request.get(`GetBook.php?ID=noexiste${Date.now()}`);

    expect(res.status()).toBe(404);
    expect(await res.json()).toEqual({
      msg: 'The book by requested bookid / author name does not exists!',
    });
  });
});
