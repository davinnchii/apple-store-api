const express = require('express');
const cors = require('cors');
const path = require('path');

const { productsRouter } = require('./routes/products.routes');

const app = express();

app.use(cors());
app.get('/', (_, res) => {
	res.send('Hello World!');
});

app.get('/health', (_, res) => {
	res.json({ status: 'ok' });
});

// Product images. On Vercel these are served by the CDN straight from /public.
app.use(express.static(path.resolve(__dirname, '..', 'public'), {
	index: false,
	redirect: false,
	immutable: true,
	maxAge: '7d',
}));

app.use('/products', productsRouter);

// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
	// eslint-disable-next-line no-console
	console.error(err);
	res.status(500).json({ message: 'Internal server error' });
});

module.exports = app;
