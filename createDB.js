const { MongoClient } = require('mongodb');
var data = require("./data.js").data;

const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);

const dbName = 'tc2024';

async function main() {
  await client.connect();
  console.log('✅ Подключились к серверу');

  const db = client.db(dbName);
  
  const collection = db.collection('burgers');

  await collection.deleteMany({});

  const insertResult = await collection.insertMany(data);
  console.log(`✅ Добавлено ${insertResult.insertedCount} документов в коллекцию 'burgers'`);

  return 'Готово!';
}

main()
  .then(console.log)
  .catch(console.error)
  .finally(() => client.close());