const Joi = require('joi');

const allowedStatuses = ['in-progress', 'completed', 'not-started'];

// Schema for create / update payloads
const createOrUpdateSchema = Joi.object({
  title: Joi.string().trim().min(3).max(100).required().messages({
    'string.base': 'Title must be a string',
    'string.empty': 'Title is required',
    'string.min': 'Title must be between 3 and 100 characters',
    'string.max': 'Title must be between 3 and 100 characters',
    'any.required': 'Title is required',
  }),
  description: Joi.string().trim().min(5).max(1000).required().messages({
    'string.base': 'Description must be a string',
    'string.empty': 'Description is required',
    'string.min': 'Description must be between 5 and 1000 characters',
    'string.max': 'Description must be between 5 and 1000 characters',
    'any.required': 'Description is required',
  }),
  status: Joi.string().valid(...allowedStatuses).required().messages({
    'any.only': `Status must be one of: ${allowedStatuses.join(', ')}`,
    'string.base': 'Status must be a string',
    'any.required': 'Status is required',
  }),
});

// Schema for id param
const idParamSchema = Joi.object({
  id: Joi.number().integer().positive().required().messages({
    'number.base': 'id must be a positive integer',
    'number.integer': 'id must be a positive integer',
    'number.positive': 'id must be a positive integer',
    'any.required': 'id parameter is required',
  }),
});

function validateSchema(schema, source = 'body') {
  return (req, res, next) => {
    const data = source === 'params' ? req.params : req.body;
    const { error, value } = schema.validate(data, { abortEarly: false, allowUnknown: false });
    if (error) {
      const errors = error.details.map((d) => d.message);
      return res.status(400).json({ message: 'Validation failed', errors });
    }
    // replace with validated / coerced values
    if (source === 'params') req.params = value;
    else req.body = value;
    return next();
  };
}

const validateCreateOrUpdate = validateSchema(createOrUpdateSchema, 'body');
const validateIdParam = validateSchema(idParamSchema, 'params');

module.exports = {
  validateCreateOrUpdate,
  validateIdParam,
};
