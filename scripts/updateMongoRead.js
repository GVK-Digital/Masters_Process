const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);
const { MongoClient } = require('mongodb');

const uri = process.env.MONGODB_URI || 'mongodb+srv://myworkspacegvkdigital_db_user:PJ5LJmgI13DuHezR@gvk-resorts.4egxvql.mongodb.net/GVK-Masters-process?retryWrites=true&w=majority&appName=gvk-resorts';

async function run() {
  const client = new MongoClient(uri);
  await client.connect();
  const db = client.db(process.env.MONGODB_DB || 'GVK-Masters-process');

  const res = await db.collection('tasks').deleteMany({
    $or: [
      { id: 'tsk-02' },
      { title: { $regex: 'Aspiration Questionnaire', $options: 'i' } }
    ]
  });
  console.log('Deleted tasks from Mongo:', res.deletedCount);

  const remaining = await db.collection('tasks').find({}).toArray();
  console.log('Remaining tasks in Mongo:');
  remaining.forEach(t => console.log(' - Task:', t.id, t.title));

  await client.close();
}

run().catch(console.error);
