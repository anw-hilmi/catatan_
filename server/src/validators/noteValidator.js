import Joi from "joi";

export const createNoteSchema = Joi.object({
  content: Joi.string().trim().min(2).max(255).required().messages({
    "string.base": "Catatan harus berupa teks.",
    "string.empty": "Nama dan kelas wajib diisi.",
    "string.min": "Catatan minimal 2 karakter.",
    "string.max": "Catatan maksimal 255 karakter.",
    "any.required": "Nama dan kelas wajib diisi.",
  }),
});

export const searchQuerySchema = Joi.object({
  search: Joi.string().trim().max(100).allow("").optional(),
});

export const idParamSchema = Joi.object({
  id: Joi.string().uuid().required().messages({
    "string.guid": "ID catatan tidak valid.",
    "any.required": "ID catatan wajib diisi.",
  }),
});
