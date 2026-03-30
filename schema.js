const Joi = require("joi");

module.exports.listingSchema = Joi.object({
  listing: Joi.object({
    title: Joi.string().required(),
    description: Joi.string().required(),
    location: Joi.string().required(),
    country: Joi.string().required(),
    price: Joi.number().required().min(0),
    category: Joi.string()
      .valid("Beach", "Mountain", "City", "Countryside", "Desert", "Forest", "Other")
      .optional(),
    image: Joi.alternatives()
      .try(
        Joi.object({
          url: Joi.string().uri().allow(""),
          filename: Joi.string().allow(""),
        }),
        Joi.allow(null),
        Joi.string().allow("")
      )
      .optional(),
  }).required(),
});

module.exports.reviewSchema = Joi.object({
  Review: Joi.object({
    rating: Joi.number().required().min(1).max(5),
    comment: Joi.string().required(),
  }).required(),
});
