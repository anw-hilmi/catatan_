exports.shorthands = undefined;

exports.up = (pgm) => {
  pgm.createTable("notes", {
    id: {
      type: "uuid",
      primaryKey: true,
      default: pgm.func("gen_random_uuid()"),
    },
    content: {
      type: "varchar(255)",
      notNull: true,
    },
    created_at: {
      type: "timestamptz",
      notNull: true,
      default: pgm.func("current_timestamp"),
    },
  });

  pgm.createIndex("notes", "created_at");
};

exports.down = (pgm) => {
  pgm.dropTable("notes");
};
