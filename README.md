# Practice 8 - Node.js Streams

Набір HTTP-серверів, що демонструють роботу з потоками (`Readable`, `Writable`, `Transform`) у Node.js. Платформа: **eu-node-basics-workshop**.

## Запуск

Кожен файл запускається окремо:

```bash
node <файл> [порт]
```

Порт за замовчуванням: `3000`. Файли для читання беруться з робочої директорії скрипта.

## Завдання

| # | Файл | Ендпоінт | Опис |
|---|------|----------|------|
| 25 | `stream_response.js` | `GET /file?fileName=<name>` | Стрімить локальний файл у HTTP-відповідь через `fs.createReadStream().pipe(res)` |
| 26 | `stream_upload.js` | `POST /upload` | Зберігає тіло запиту у `upload.txt` через `fs.createWriteStream()` |
| 27 | `stream_transform.js` | `GET /upper?fileName=<name>` | Читає файл стрімом і пропускає через `Transform`, який перетворює текст у верхній регістр |
| 28 | `stream_counter.js` | `POST /count` | Підраховує `bytes` і `chunks` у тілі запиту, повертає JSON |
| 29 | `stream_errors.js` | `GET /missing-file?fileName=<name>` | Граційно обробляє помилки стріму, не падає при відсутньому файлі |

## Приклади

```bash
# Response stream
curl -i "http://localhost:3000/file?fileName=stream_response.js"

# Upload
curl -X POST --data-binary @stream_response.js http://localhost:3000/upload

# Transform (uppercase)
curl -i "http://localhost:3000/upper?fileName=stream_response.js"

# Counter
curl -X POST --data-binary @stream_response.js http://localhost:3000/count

# Error handling (файл не існує)
curl -i "http://localhost:3000/missing-file?fileName=nope.txt"
```

## Коди відповідей

| Код | Коли |
|-----|------|
| `200` | Успішна операція |
| `400` | Відсутній `fileName` або файл не знайдено (`stream_response`, `stream_transform`); відсутній `fileName` у `stream_errors` |
| `404` | Невідомий маршрут або неправильний метод |
| `500` | Помилка стріму в `stream_errors` (файл не існує / недоступний) — сервер продовжує працювати |