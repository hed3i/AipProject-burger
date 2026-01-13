const { MongoClient } = require('mongodb');
var data = require("./data.js").data;

console.log("Данные для импорта:", data);

const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);
const dbName = 'tc2024';

async function main() {
  await client.connect();
  console.log('✅ Подключились к серверу');

  const db = client.db(dbName);
  
  await db.collection('burgers').deleteMany({});
  
  const result = await db.collection('burgers').insertMany(data);
  console.log(`✅ Добавлено ${result.insertedCount} документов`);

  return 'Готово!';
}

main()
  .then(console.log)
  .catch(console.error)
  .finally(() => client.close());