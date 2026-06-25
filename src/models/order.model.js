import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // Links to the User model
      required: true,
    },
    driver: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Driver", // Links to the Driver model
      // Not required initially because when order is created, driver is not yet assigned!
    },
    pickupLocation: {
      type: {
        type: String,
        enum: ["Point"],
        default: "Point",
      },
      coordinates: {
        type: [Number], // [Longitude, Latitude]
        required: true,
      },
      address: {
        type: String, // Readable address like "Main Street, Mumbai"
      }
    },
    dropLocation: {
      type: {
        type: String,
        enum: ["Point"],
        default: "Point",
      },
      coordinates: {
        type: [Number], // [Longitude, Latitude]
        required: true,
      },
      address: {
        type: String, 
      }
    },
    status: {
      type: String,
      enum: ["PENDING", "ACCEPTED", "ON_WAY", "COMPLETED", "CANCELLED"],
      default: "PENDING",
    },
    fare: {
      type: Number,
      required: true,
    },
    distanceKM: {
      type: Number, // Useful for analytics later
    },
    paymentStatus: {
      type: String,
      enum: ["PENDING", "PAID", "FAILED"],
      default: "PENDING",
    }
  },
  { timestamps: true }
);

// Create geospatial index for location-based queries
orderSchema.index({ pickupLocation: "2dsphere" });

export const Order = mongoose.model("Order", orderSchema);