import { test, expect } from '@playwright/test';

test.describe('POST /DeleteBook.php - Eliminar libro', () => {
  test.beforeEach(async ({ request }) => {
    await request.get('GetBook.php?ID=warmup');
  });

  test('elimina un libro existente', async ({ request }) => {
    const libro = {
      name: 'The Pragmatic Programmer',
      isbn: 'pp' + Date.now(),
      aisle: '44',
      author: 'Andrew Hunt',
    };
    const id = libro.isbn + libro.aisle;

    await request.post('Addbook.php', { data: libro });

    const start = Date.now();
    const res = await request.post('DeleteBook.php', { data: { ID: id } });
    const elapsed = Date.now() - start;

    expect(res.status()).toBe(200);
    expect(await res.json()).toEqual({ msg: 'book is successfully deleted' });
    expect(elapsed).toBeLessThan(500);
  });

  test('retorna 404 al intentar eliminar un libro que no existe', async ({ request }) => {
    const res = await request.post('DeleteBook.php', {
      data: { ID: `noexiste${Date.now()}` },
    });

    expect(res.status()).toBe(404);
    expect(await res.json()).toEqual({
      msg: 'Delete Book operation failed, looks like the book doesnt exists',
    });
  });
});
