import { MongoClient } from 'mongodb';

export async function connectToDatabase() {
  const client = await MongoClient.connect(
    'mongodb+srv://Nejad:RZfP6cn2WGjQg1jg@cluster0.dxc5urd.mongodb.net/nextjs-auth-prj?retryWrites=true&w=majority&appName=Cluster0'
  );

  return client;
}
