import { test, expect } from '@playwright/test';

test.describe('Pruebas de integración - Library API', () => {
  test.beforeEach(async ({ request }) => {
    await request.get('GetBook.php?ID=warmup');
  });

  test('crea, consulta y elimina dos libros', async ({ request }) => {
    const libros = [
      {
        name: 'Clean Code',
        isbn: 'cc' + Date.now(),
        aisle: '45',
        author: 'Robert Martin',
      },
      {
        name: 'El Principito',
        isbn: 'ep' + Date.now(),
        aisle: '46',
        author: 'Antoine de Saint-Exupery',
      },
    ];
    const ids: string[] = [];

    for (const libro of libros) {
      const start = Date.now();
      const res = await request.post('Addbook.php', { data: libro });
      const elapsed = Date.now() - start;

      expect(res.status()).toBe(200);
      const body = await res.json();
      expect(body).toEqual({
        Msg: 'successfully added',
        ID: libro.isbn + libro.aisle,
      });
      expect(elapsed).toBeLessThan(500);
      ids.push(body.ID);
    }

    for (let i = 0; i < libros.length; i++) {
      const start = Date.now();
      const res = await request.get(`GetBook.php?ID=${ids[i]}`);
      const elapsed = Date.now() - start;

      expect(res.status()).toBe(200);
      expect(await res.json()).toEqual([
        {
          book_name: libros[i].name,
          isbn: libros[i].isbn,
          aisle: libros[i].aisle,
          author: libros[i].author,
        },
      ]);
      expect(elapsed).toBeLessThan(500);
    }

    for (const id of ids) {
      const start = Date.now();
      const res = await request.post('DeleteBook.php', { data: { ID: id } });
      const elapsed = Date.now() - start;

      expect(res.status()).toBe(200);
      expect(await res.json()).toEqual({ msg: 'book is successfully deleted' });
      expect(elapsed).toBeLessThan(500);
    }

    for (const id of ids) {
      const res = await request.get(`GetBook.php?ID=${id}`);

      expect(res.status()).toBe(404);
      expect(await res.json()).toEqual({
        msg: 'The book by requested bookid / author name does not exists!',
      });
    }
  });
});
