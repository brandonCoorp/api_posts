import * as Joi from 'joi';

export const envValidation = Joi.object({
  NODE_ENV: Joi.string().valid('development', 'production', 'test', 'local').default('development'),

  PORT: Joi.number().port().default(3000),

  DB_HOST: Joi.string().trim().min(1).required(),
  DB_PORT: Joi.number().port().required(),
  DB_USER: Joi.string().trim().min(1).required(),
  DB_PASSWORD: Joi.string().trim().min(1).required(),
  DB_NAME: Joi.string().trim().min(1).required(),
});
