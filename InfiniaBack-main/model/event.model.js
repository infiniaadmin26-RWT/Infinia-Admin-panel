const mongoose = require("mongoose");

const EventSchema = mongoose.Schema(
  {
    imgSrc: {type:String},
    title: {type:String},
    description: {type:String},
  },
  {
    versionKey: false,
  }
);

const EventModel = mongoose.model("event", EventSchema);

module.exports = {
    EventModel
};
