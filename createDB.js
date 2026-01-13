const { MongoClient } = require('mongodb');

const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);

const dbName = 'tc2024';

async function main() {
  await client.connect();
  console.log('✅ Подключились к MongoDB');

  const db = client.db(dbName);

  await db.collection('burgers').deleteMany({});

  const burgersData = [
    {
      nick: "cheeseburger",
      title: "Чизбургер",
      picture: "/images/cheeseburger.jpg",
      desc: "Сочный говяжий бургер с сыром чеддер и свежими овощами."
    },
    {
      nick: "chickenburger",
      title: "Куриный бургер",
      picture: "/images/chickenburger.jpg",
      desc: "Нежная куриная котлета в панировке с соусом и салатом."
    },
    {
      nick: "doublecheeseburger",
      title: "Двойной чизбургер",
      picture: "/images/doublecheeseburger.png",
      desc: "Два говяжьих патти, два слоя сыра и фирменный соус в мягкой булочке."
    }
  ];

  const result = await db.collection('burgers').insertMany(burgersData);
  console.log(`✅ Добавлено ${result.insertedCount} бургеров в коллекцию 'burgers'`);

  return 'Готово!';
}

main()
  .then(console.log)
  .catch(console.error)
  .finally(() => client.close());