import mongoose from 'mongoose';
import { MONGODB_URI } from '../config.js';

export async function connectDb() {
    await mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 5000 });
    console.log(`MongoDB connected: ${mongoose.connection.name}`)
}

export async function disconnectDb() {
    await mongoose.disconnect();
}