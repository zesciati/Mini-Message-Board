# credit

I’d like to thank iratesole and the minimessageboard project for showing how it’s done at a basic level.

# tech stack

- template ejs engine
- express

# Logic flow

## server.js

mengaktifkan template ejs engine, memberikan path ke indexRouter, mengaktifkan url encoded untuk menangkap data form(form.ejs) yang disubmit untuk index.ejs

## indexRouter.js

menggunakan router express dan terdapat juga array messages.

```js
indexRouter.get("/", (req, res) => {});
```

untuk membuka index.ejs

```js
indexRouter.get("/new", (req, res) => {});
```

untuk membuka form.ejs

```js
indexRouter.post("/new", (req, res) => {});
```

berhubungan dengan url encoded di server.js untuk data form yang di submit

```js
indexRouter.get("/message/:id", (req, res) => {});
```

untuk membuka detail.ejs

# index.ejs

```js
<% messages.forEach((message, index)=> { %>
```

index yang akan digunakan untuk /:id di indexRouter.js
