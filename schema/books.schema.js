const { Schema, model } = require("mongoose");

const Book = new Schema(
  {
    title: {
      type: String,
      allowNull: [false, "title bo'lmasligi kerak"],
      minlength: [3, "kitob nomi kamida 3 ta harf bo'lishi kerak"],
      maxlength: [15, "kitob nomi maksimal 15 harfdan iborat bo'lishi kerak"],
      set: (value) => value.trim().toLowerCase(),
      match: [/^[a-zA-Z ]+$/, "faqatgina harf bo'lishi kerak"],
    },
    authorId: {
      type: String,
      allowNull: false,
      minlength: [3, "muallif nomi kamida 3 ta harfdan iborat bo'ishi kerak"],
      match: [/^[a-zA-Z ]+$/, "faqatgina harf bo'lishi kerak"],
    },
    period: {
      type: String,
      allowNull: false,
      enum: {
        values: ["Temuriylar davri","Jadid adabiyoti","Sovet davri ","Mustaqillik davri"],
        message: `{VALUE} davri mos kelmadi!`,
      },
    },
    pages: {
      type: Number,
      allowNull: false,
      min: [40, "kitob varaqi kamida 40 betdan iborat bo'lishi kerak"],
      match: [/^[0-9]+$/, "faqatgina raqam bo'lishi kerak"]
    },
    publishedYear: {
      type: Date,
      allowNull: false,
      match: [/^[0-9]+$/, "faqatgina raqam bo'lishi kerak"]
      
    },
    ganre: {
      type: String,
      allowNull: true,
      enum: {
        values: [
          "Tarixiy",
          "Fantastika",
          "Ilmiy fantastika",
          "Detektiv",
          "Roman",
          "She’riyat",
          "Dramma",
          "Biografiya",
          "Avtobiografiya",
          "Psixologiya",
          "Falsafa",
          "Diniy",
          "Sarguzasht",
          "Bolalar adabiyoti",
          "Komediya",
          "Tragediya",
          "Erkin mavzu",
          "Hujjatli",
          "Jangari",
          "Romantik",
          "Ilmiy-ommabop",
          "Esselar",
          "Fantaziya",
        ],
        message: `{VALUE} davri mos kelmadi!`,
      }
      
    },
    desc: {
      type: String,
      allowNull: false,
    },
    authorId: {
        type: Schema.Types.ObjectId,
        ref: "Author",
        allowNull: false
    }
  },
  {
    versionKey: false,
    timeseries: true
  }
);

const BookSchema = model("Book", Book);
module.exports = BookSchema;
