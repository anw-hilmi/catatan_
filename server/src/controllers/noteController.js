import { pool } from "../config/db.js";
import {
  createNoteSchema,
  idParamSchema,
  searchQuerySchema,
} from "../validators/noteValidator.js";

export const getNotes = async (req, res, next) => {
  try {
    const { error, value } = searchQuerySchema.validate(req.query);
    if (error) {
      return res.status(400).json({
        status: "error",
        message: error.details[0].message,
      });
    }

    const search = value.search || "";
    let result;

    if (search) {
      const escaped = search.replace(/[\\%_]/g, "\\$&");
      result = await pool.query(
        `SELECT id, content, created_at
         FROM notes
         WHERE content ILIKE $1 ESCAPE '\\'
         ORDER BY created_at DESC`,
        [`%${escaped}%`],
      );
    } else {
      result = await pool.query(
        `SELECT id, content, created_at
         FROM notes
         ORDER BY created_at DESC`,
      );
    }

    return res.status(200).json({
      status: "success",
      data: result.rows,
    });
  } catch (err) {
    next(err);
  }
};

export const createNote = async (req, res, next) => {
  try {
    const { error, value } = createNoteSchema.validate(req.body);
    if (error) {
      return res.status(400).json({
        status: "error",
        message: error.details[0].message,
      });
    }

    const result = await pool.query(
      `INSERT INTO notes (content)
       VALUES ($1)
       RETURNING id, content, created_at`,
      [value.content],
    );

    return res.status(201).json({
      status: "success",
      message: "Catatan berhasil ditambahkan.",
      data: result.rows[0],
    });
  } catch (err) {
    next(err);
  }
};

export const deleteNote = async (req, res, next) => {
  try {
    const { error, value } = idParamSchema.validate(req.params);
    if (error) {
      return res.status(400).json({
        status: "error",
        message: error.details[0].message,
      });
    }

    const result = await pool.query(
      `DELETE FROM notes WHERE id = $1 RETURNING id`,
      [value.id],
    );

    if (result.rowCount === 0) {
      return res.status(404).json({
        status: "error",
        message: "Catatan tidak ditemukan.",
      });
    }

    return res.status(200).json({
      status: "success",
      message: "Catatan berhasil dihapus.",
    });
  } catch (err) {
    next(err);
  }
};
