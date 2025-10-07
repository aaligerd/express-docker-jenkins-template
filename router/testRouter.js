const express = require('express');
const { getHealthTest } = require('../controller/testController');

const testRouter = express.Router();

testRouter.get('/health', getHealthTest);

module.exports = testRouter;