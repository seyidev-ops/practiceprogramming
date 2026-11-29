# Weeks 10–11 · MongoDB

> 🧠 Right now our API keeps data in an array. Restart the server and every new order is **gone**. A **database** is the restaurant's store room — it keeps everything safely, even when the kitchen closes for the night.

🎬 **Watch:** [MongoDB Tutorial for Beginners — Full Course (Atlas, Compass, mongosh, Node.js, Express)](https://www.youtube.com/watch?v=p1NEtNmO33s)

## 1. Databases and types of databases

| Type | Stores data as | Examples | Think of it as… |
|---|---|---|---|
| **Relational (SQL)** | Tables with fixed columns, linked by keys | MySQL, PostgreSQL, SQL Server | A set of strict spreadsheets |
| **Document (NoSQL)** | Flexible JSON-like documents | **MongoDB**, Firestore | A filing cabinet of JSON folders |
| Key–value | key → value | Redis | A giant dictionary (great for caching) |
| Graph | nodes and links | Neo4j | A social network map |

MongoDB fits JavaScript developers perfectly: you store and read data that looks just like JavaScript objects.

## 2. MongoDB vocabulary

| SQL word | MongoDB word | FoodieHub example |
|---|---|---|
| database | **database** | `foodiehub` |
| table | **collection** | `restaurants`, `orders` |
| row | **document** | `{ "name": "Suya Spot", "rating": 4.2 }` |
| column | **field** | `name`, `rating` |
| primary key | **`_id`** (an ObjectId) | `"_id": ObjectId("665f1c…")` |

## 3. ObjectID

Every document gets a unique `_id`, automatically, like `ObjectId("665f1c2b9d3e4a0012345678")`. It's 12 bytes: a **timestamp** (when it was created) + random bytes + a counter — unique across machines without asking a central server.

```js
const { ObjectId } = require('mongodb');
new ObjectId('665f1c2b9d3e4a0012345678').getTimestamp();   // when it was created
```

## 4. MongoDB architecture (simply)

```text
Your Express app ──(driver / Mongoose)──► MongoDB server (mongod) ──► databases ──► collections ──► documents
                                               │
                                     In production: a "replica set" — 3 copies of the data on
                                     different machines, so if one dies the others keep going.
                                     Atlas sets this up for you automatically.
```

## 5. Set up MongoDB Atlas (free cloud database) — step by step

1. Go to <https://www.mongodb.com/cloud/atlas/register> and sign up (free).
2. **Create a cluster** → choose the **Free (M0)** option and a region near you.
3. **Database Access** → *Add new database user* → username + a strong password (save it!).
4. **Network Access** → *Add IP address* → *Allow access from anywhere* (`0.0.0.0/0`) while learning.
5. **Connect** → *Drivers* → copy the connection string:

```text
mongodb+srv://ada:<db_password>@cluster0.abcde.mongodb.net/?retryWrites=true&w=majority
```

Replace `<db_password>` and add the database name before the `?`: `…mongodb.net/foodiehub?retryWrites=…`

> 💡 **Prefer offline?** Install [MongoDB Community Server](https://www.mongodb.com/try/download/community) and use `mongodb://127.0.0.1:27017/foodiehub`.

## 6. MongoDB Compass: installation and dashboard

**Compass** is a free app to *see* your data.

1. Download from <https://www.mongodb.com/products/tools/compass> and install.
2. Paste your connection string → **Connect**.
3. The dashboard shows your **databases → collections → documents**. You can add, edit, filter (`{ "location_id": 3 }`) and delete documents, and view indexes.

🎬 **Watch:** [Complete MongoDB Tutorial #4 - Using MongoDB Compass](https://www.youtube.com/watch?v=bJSj1a84I20)

## 7. CRUD operations (in the shell: `mongosh`)

Compass has a built-in **mongosh** shell (bottom of the window). Try:

```js
use foodiehub

// CREATE
db.restaurants.insertOne({ name: 'Suya Spot', city: 'Lagos', min_price: 9, cuisines: ['African'] })
db.restaurants.insertMany([{ name: 'A', min_price: 5 }, { name: 'B', min_price: 25 }])   // a BULK insert

// READ
db.restaurants.find()                                   // everything
db.restaurants.find({ city: 'Lagos' })                  // filter
db.restaurants.find({ min_price: { $lte: 10 } })        // operators: $lt $lte $gt $gte $ne $in
db.restaurants.find({ cuisines: { $in: ['African', 'Indian'] } })
db.restaurants.find().sort({ min_price: -1 }).limit(2)  // sort high→low, first 2
db.restaurants.findOne({ name: 'Suya Spot' })
db.restaurants.countDocuments({ city: 'Lagos' })

// UPDATE
db.restaurants.updateOne({ name: 'Suya Spot' }, { $set: { rating: 4.4 } })
db.restaurants.updateMany({}, { $inc: { views: 1 } })   // $inc = increase a number

// DELETE
db.restaurants.deleteOne({ name: 'A' })
```

## 8. Read and write operations, write concerns and their levels

- **Read operations** = `find`, `findOne`, `countDocuments`, `aggregate`.
- **Write operations** = `insert`, `update`, `delete`.

A **write concern** says *how sure* MongoDB must be before it tells you "saved ✅":

| Write concern | Meaning | Trade-off |
|---|---|---|
| `w: 0` | Don't wait for any confirmation | Fastest, can silently lose data |
| `w: 1` | The main (primary) server saved it | Fast, good default for simple apps |
| `w: "majority"` | Most servers in the replica set saved it | Safer — Atlas's default (see `w=majority` in your connection string) |
| `j: true` | Also written to the on-disk journal | Survives a crash |

```js
db.orders.insertOne({ total: 26 }, { writeConcern: { w: 'majority', j: true } })
```

> 🧠 Like a bank deposit: `w:0` = posting cash through the door; `w:1` = the cashier says "got it"; `majority` = the cashier *and* the manager both sign the receipt.

## 9. Bulk inserts

Inserting many documents in **one** trip to the database is much faster than one at a time:

```js
await Restaurant.insertMany(arrayOf16Restaurants);   // Mongoose
db.collection.insertMany([...], { ordered: false })  // keep going even if one fails
```

Our capstone **seed script** does exactly this to fill the database with sample data.

## 10. Data modelling: approach and perspectives

**Data modelling** = deciding what your data looks like and how pieces connect. Start from the **screens and questions** your app has:

- "Show all breakfast places in Mumbai, cheapest first" → restaurants need `location_id`, `mealtype_ids`, `min_price`.
- "Show this restaurant's menu" → the menu belongs to the restaurant.
- "Show my orders" → orders need the `user` id.

### Types of data models

| Model | Shape | Example |
|---|---|---|
| **Flat** | One big table/list, no relations | A CSV of contacts |
| **Hierarchical** | A tree: parent → children | Folders and files; a restaurant → menu → items |
| **Relational** | Tables linked by keys | `orders.user_id → users.id` (SQL) |
| **Star schema** | A central "facts" table surrounded by "dimension" tables | Analytics: `sales` in the middle; `date`, `city`, `product` around it |
| **Object-relational** | Relational tables that can also store objects/arrays | PostgreSQL with JSON columns |
| **Document (MongoDB)** | Nested JSON documents, optional references | Our FoodieHub data |

### Data modelling in MongoDB: embed or reference?

```js
// EMBED: put the menu INSIDE the restaurant (one read gets everything)
{ name: 'Suya Spot', menu: [ { name: 'Beef Suya', price: 6 }, ... ] }

// REFERENCE: store only the id and look it up separately
{ _id: ObjectId('o1'), user: ObjectId('u7'), total: 26 }     // an order points to a user
```

| Embed when… | Reference when… |
|---|---|
| the data is always read together | the data is shared by many documents |
| the "child" list is small and bounded (a menu) | the list can grow forever (all orders of a user) |
| the child has no life on its own | the child is important on its own (users, restaurants) |

FoodieHub: **menu items are embedded** in restaurants; **orders reference** users and restaurants.

## 11. Connecting MongoDB and Node.js with Mongoose

**Mongoose** adds **schemas** (rules about the shape of data), validation and handy methods.

```bash
npm install mongoose dotenv
```

```text
# .env   (never commit this file!)
MONGO_URI=mongodb+srv://ada:yourpassword@cluster0.abcde.mongodb.net/foodiehub
```

```js
// server.js
require('dotenv').config();
const mongoose = require('mongoose');

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB connected'))
  .catch((err) => console.error('❌', err.message));
```

```js
// models/Restaurant.js — a SCHEMA and a MODEL
const { Schema, model } = require('mongoose');

const restaurantSchema = new Schema({
  name: { type: String, required: true, trim: true },
  city: String,
  min_price: { type: Number, required: true, min: 0 },
  cuisines: [String],
  menu: [{ name: String, price: Number }],        // embedded
}, { timestamps: true });                          // adds createdAt / updatedAt

module.exports = model('Restaurant', restaurantSchema);   // collection name: "restaurants"
```

🎬 **Watch:** [Intro to MongoDB and Mongoose | Node.js Tutorials for Beginners](https://www.youtube.com/watch?v=-PdjUx9JZ2E)

## 12. MongoDB CRUD operations from Node (Mongoose)

```js
const Restaurant = require('./models/Restaurant');

// CREATE
const r = await Restaurant.create({ name: 'Suya Spot', city: 'Lagos', min_price: 9 });

// READ
await Restaurant.find({ city: 'Lagos' }).sort({ min_price: 1 }).limit(10);
await Restaurant.findById(id);
await Restaurant.findOne({ name: 'Suya Spot' });

// UPDATE
await Restaurant.findByIdAndUpdate(id, { min_price: 10 }, { new: true, runValidators: true });

// DELETE
await Restaurant.findByIdAndDelete(id);
```

In an Express route:

```js
app.get('/api/restaurants', async (req, res) => {
  res.json(await Restaurant.find());
});
```

## 13. Base routes

The **base route** is the common start of all your API URLs, e.g. `/api`. It keeps API routes separate from web pages and makes versioning easy (`/api/v1`, `/api/v2`):

```js
app.use('/api/restaurants', restaurantRoutes);
app.use('/api/orders', orderRoutes);
```

## 14. Parameterising the API based on user search

The filter page sends the user's choices; the API turns them into a database query **step by step**:

```js
// GET /api/restaurants/filter?mealtype=1&location=3&cuisine=1,2&lcost=10&hcost=20&sort=-1&page=2
exports.filterRestaurants = async (req, res) => {
  const { mealtype, location, cuisine, lcost, hcost } = req.query;
  const sort = Number(req.query.sort) === -1 ? -1 : 1;
  const page = Number(req.query.page) || 1;
  const limit = 2;

  const query = {};                                                     // start empty…
  if (mealtype) query.mealtype_ids = Number(mealtype);                  // …add only what was chosen
  if (location) query.location_id = Number(location);
  if (cuisine) query.cuisine_ids = { $in: cuisine.split(',').map(Number) };
  if (lcost || hcost) query.min_price = { $gte: Number(lcost) || 0, $lte: Number(hcost) || 1e9 };

  const [restaurants, total] = await Promise.all([
    Restaurant.find(query).sort({ min_price: sort }).skip((page - 1) * limit).limit(limit),
    Restaurant.countDocuments(query),
  ]);
  res.json({ restaurants, page, totalPages: Math.ceil(total / limit), total });
};
```

**Pagination** = `skip((page - 1) * limit).limit(limit)` — page 2 with 2 per page skips 2 and takes 2.

## ✍️ Exercises

1. Create a free Atlas cluster, connect with Compass, and insert 3 restaurants by hand.
2. In mongosh: find restaurants under $15, sorted by rating; count them; update one; delete one.
3. Build [P8 · Notes REST API](/practice-projects/p08-notes-api/README.md) (full CRUD with Mongoose).
4. Draw (on paper) the data model for a library app: books, members, loans. What would you embed, what would you reference?

## 🏆 Capstone

→ **[Milestone 6: Make the FoodieHub database with MongoDB](/capstone/milestone-6-mongodb.md)**, then the ⭐ [Video streaming backend](/practice-projects/mini-3-video-streaming/README.md).

## ✅ Checklist

- [ ] I can explain SQL vs NoSQL and collection/document/field
- [ ] I have an Atlas cluster and can browse it in Compass
- [ ] I can do CRUD in mongosh and with Mongoose
- [ ] I can explain write concerns and bulk inserts
- [ ] I know when to embed and when to reference
- [ ] My API builds a MongoDB query from the user's search options
