import mongoose from 'mongoose';

const Connection = async (url) => {
    try {
        mongoose.set('strictQuery', false);
        await mongoose.connect(url, {
            family: 4,
            serverSelectionTimeoutMS: 10000,
        });
        console.log('Database connected successfully');
    } catch (error) {
        console.log('Error while connecting to the database ', error);
    }
};

export default Connection;