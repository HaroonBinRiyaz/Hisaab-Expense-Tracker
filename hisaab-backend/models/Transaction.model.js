import mongoose from "mongoose";

const transactionSchema = new mongoose.Schema(
    {
        name:{
            type: String,
            required: true,
            trim: true
        },
        category:{
            type: String,
            required: true,
            trim: true
        },
        type:{
            type: String,
            enum: ["Income", "Expense"],
            required: true },
        date:{
            type: String, 
            required: true 
        }, // "YYYY-MM-DD", same as your date input
        amount:{
            type: Number,
            required: true, 
            min: 0 
        },
        user:{ 
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },
    },
        {timestamps: true }
);

// Your React code uses tx.id, but MongoDB uses _id. This converts it on the way out.
transactionSchema.set("toJSON", {
  transform: (doc, ret) => {
    ret.id = ret._id.toString();
    delete ret._id;
    delete ret.__v;
    return ret;
  },
});

export default mongoose.model("Transaction", transactionSchema);