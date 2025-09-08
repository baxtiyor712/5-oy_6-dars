const { Schema, default: mongoose } = require("mongoose");

const Author = new Schema(
  {
    full_name: {
      type: String,
      allowNull: [false, "full_name bo'lmasligi kerak"],
      min: [3, "full_name kamida 3 ta harfdan iborat bo'ishi kerak"],
      set: (value) => value.trim().toLowerCase(),
      match: [/^[a-zA-Z ]+$/, "faqatgina harf bo'lishi kerak"],
    },
    date_of_birth: {
      type: Number,
      allowNull: [false, "date_of_birth bo'lmasligi kerak"],
      validate: {
        validator: function (value) {
          return /^\d{4}/.test(value);
        },
        message: "tug'ilgan yil 4 ta raqamdan tashkil topish kerak",
      },
    },
    date_of_death: {
      type: Number,
      allowNull: true,
      default: 0,
      validate: {
        validator: function (value) {
          return /^\d{4}/.test(value);
        },
        message: "tug'ilgan yil 4 ta raqamdan tashkil topish kerak",
      },
    },
    period: {
      type: String,
      allowNull: false,
      enum: {
        values: [
          "Temuriylar davri",
          "Jadid adabiyoti",
          "Sovet davri ",
          "Mustaqillik davri",
        ],
        message: `{VALUE} davri mos kelmadi!`,
      },
    },
    creativity: {
      type: String,
      allowNull: false,
      minlength: [5, "ijodi haqida kamida 20 harflik malumot bo'lishi kerak"],
      maxlength: [
        500,
        "ijodi haqida maksimal 500 harflik malumot bo'lishi kerak",
      ],
      match: [/^[a-zA-Z ]+$/, "faqatgina harf bo'lishi kerak"],
    },
    bio: {
      type: String,
      allowNull: false,
      minlength: [5, "muallif biosi kamida 20 harflik malumot bo'lishi kerak"],
      maxlength: [500,"muallif biosi maksimal 500 harflik malumot bo'lishi kerak"],
    },
    photo: {
      type: String,
      allowNull: false,
      match: [/^https:\/\/.*/, "bu yerga rasm URL kerak"],
    },
    phoneNumber: {
      type: String,
      allowNull: false,
      validate: {
        validator: function (value) {
          return /^\+998\d{2} \d{3} \d{2} \d{2}/.test(value);
        },
        message: "+99800 000 00 00 formatida bolishi kerak",
      },
    },
  },
  {
   timeseries: true,
   versionKey: false
}
)

Author.statics.findByFullName = function(value){
    return this.find({full_name: value})
}

const AuthorSchema = mongoose.model("Author", Author);
module.exports = AuthorSchema;
