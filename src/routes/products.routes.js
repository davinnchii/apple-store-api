'use strict';

const express = require('express');
const controller = require('../controllers/products.controller');

const productsRouter = express.Router();

// Express 4 doesn't catch rejected promises; forward them to the error handler.
const wrap = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

productsRouter.get('/', wrap(controller.getAll));
productsRouter.get('/new', wrap(controller.getNewProducts));
productsRouter.get('/discount', wrap(controller.getDiscount));
productsRouter.get('/count', wrap(controller.getItemsCount));
productsRouter.get('/:id', wrap(controller.getById));
productsRouter.get('/:id/recommended', wrap(controller.getRecommendedProducts));

module.exports = { productsRouter };
