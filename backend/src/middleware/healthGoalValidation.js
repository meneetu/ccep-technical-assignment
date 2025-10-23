const { body, validationResult, param } = require('express-validator');

const allowedStatuses = ['in-progress', 'completed', 'not-started'];

const createOrUpdateRules = [
  body('title')
    .exists({ checkNull: true, checkFalsy: true }).withMessage('Title is required')
    .isString().withMessage('Title must be a string')
    .trim()
    .isLength({ min: 3, max: 100 }).withMessage('Title must be between 3 and 100 characters'),
  body('description')
    .exists({ checkNull: true, checkFalsy: true }).withMessage('Description is required')
    .isString().withMessage('Description must be a string')
    .trim()
    .isLength({ min: 5, max: 1000 }).withMessage('Description must be between 5 and 1000 characters'),
  body('status')
    .exists({ checkNull: true, checkFalsy: true }).withMessage('Status is required')
    .isString().withMessage('Status must be a string')
    .custom((value) => allowedStatuses.includes(value)).withMessage(`Status must be one of: ${allowedStatuses.join(', ')}`),
];

const idParamRule = [
  param('id')
    .exists().withMessage('id parameter is required')
    .toInt()
    .custom((value) => Number.isInteger(value) && value > 0).withMessage('id must be a positive integer'),
];

function handleValidationErrors(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ message: 'Validation failed', errors: errors.array().map(e => e.msg) });
  }
  return next();
}

module.exports = {
  createOrUpdateRules,
  idParamRule,
  handleValidationErrors,
};
