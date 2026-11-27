import mongoose from 'mongoose';

const Schema = mongoose.Schema;

const PlaceSchema = new Schema({
  name: { type: String, required: true },
  location: { type: String, required: true },
  type: { type: String, enum: ["City", "Beach", "Mountain", "Countryside", "Landmark", "Restaurant", "Other"], required: true },
  notes: { type: String },
  visited: { type: Boolean, default: false },
  visitDate: { type: Date },
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User'
  }
  
});

const dateValidator = (date) => {
  return date <= new Date();
}
PlaceSchema.path("visitDate").validate(dateValidator);

export default mongoose.model('Place', PlaceSchema);