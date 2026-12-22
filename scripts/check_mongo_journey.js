const { MongoClient } = require('mongodb');
const uri = process.env.MONGODB_URI || 'mongodb+srv://myworkspacegvkdigital_db_user:PJ5LJmgI13DuHezR@gvk-resorts.4egxvql.mongodb.net/GVK-Masters-process?retryWrites=true&w=majority&appName=gvk-resorts';

async function run() {
  const client = new MongoClient(uri);
  await client.connect();
  const db = client.db(process.env.MONGODB_DB || 'GVK-Masters-process');
  const records = await db.collection('journey_records').find({ studentId: 'usr-student-01' }).sort({ stageNumber: 1 }).toArray();
  console.log('MongoDB journey_records count:', records.length);
  records.slice(0, 10).forEach(r => {
    console.log(`Stage ${r.stageNumber}: ${r.stageName.padEnd(30)} status=${r.status} completionDate=${r.completionDate || 'none'}`);
  });
  await client.close();
}

run().catch(console.error);
