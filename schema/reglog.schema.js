const { Schema, default: mongoose } = require("mongoose");

const Login = new Schema(
  {
    full_name: {
      type: String,
      allowNull: [false, "full_name bo'lmasligi kerak"],
      min: [3, "full_name kamida 3 ta harfdan iborat bo'ishi kerak"],
      set: (value) => value.trim().toLowerCase(),
      match: [/^[a-zA-Z ]+$/, "faqatgina harf bo'lishi kerak"],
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
    email: {
      type: String,
      allowNull: false,
      validate: {
        validator: function (value) {
          return /^[a-zA-Z0-9]+@gmail\.com$/.test(value);
        },
        message: "Email noto'gri",
      },
    },
    password: {
      type: String,
      allowNull: false,
      validate: {
        validator: function (value) {
          return /^[A-Za-z0-9]{8,}$/.test(value);
        },
        message: "kamida 8 ta harf  yoki raqamdan iborat bo'lishi kerak ",
      },
    },
  },
  {
    timeseries: true,
    versionKey: false,
  }
);

Login.statics.findByFullName = function (value) {
  return this.find({ full_name: value });
};

const REGLOG = mongoose.model("Login", Login);
module.exports = REGLOG;
