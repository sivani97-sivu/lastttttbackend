const mongoose = require("mongoose");
const Book = require("./models/Book"); // adjust the path to your Book model

// ------------------ Connect to MongoDB ------------------
mongoose.connect("mongodb://127.0.0.1:27017/bookstore", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("MongoDB connected"))
.catch((err) => console.error("MongoDB connection error:", err));

// ------------------ Books Array ------------------
const books = [
  {
    title: "The Silent Patient",
    author: "Alex Michaelides",
    year: 2019,
    genre: "Thriller",
    isbn: "9781250301697",
    rented: false,
    image: "/images/silentpatient.jpg",
  },
  {
    title: "Atomic Habits",
    author: "James Clear",
    year: 2018,
    genre: "Self-help",
    isbn: "9780735211292",
    rented: false,
    image: "/images/atomichabits.jpg",
  },
  {
    title: "Educated",
    author: "Tara Westover",
    year: 2018,
    genre: "Memoir",
    isbn: "9780399590504",
    rented: false,
    image: "/images/Educated.jpg",
  },
  {
    title: "Dune",
    author: "Frank Herbert",
    year: 1965,
    genre: "Sci-fi",
    isbn: "9780441013593",
    rented: false,
    image: "/images/Dune.jpg",
  },
  {
    title: "It Ends With Us",
    author: "Colleen Hoover",
    year: 2016,
    genre: "Romance",
    isbn: "9781501110368",
    rented: false,
    image: "/images/ItEndsWithUs.jpg",
  },
  {
    title: "The Housemaid",
    author: "Freida McFadden",
    year: 2022,
    genre: "Thriller",
    isbn: "9781538742566",
    rented: false,
    image: "/images/thehousemaid.jpg",
  },
  {
    title: "Iron Flame",
    author: "Rebecca Yarros",
    year: 2023,
    genre: "Fantasy",
    isbn: "9781649374172",
    rented: false,
    image: "/images/Ironflame.jpg",
  },
  {
    title: "Fourth Wing",
    author: "Rebecca Yarros",
    year: 2023,
    genre: "Fantasy",
    isbn: "9781649374042",
    rented: false,
    image: "/images/fourthwing.jpg",
  },
  {
    title: "The Ballad of Songbirds and Snakes",
    author: "Suzanne Collins",
    year: 2020,
    genre: "Dystopian",
    isbn: "9781338635171",
    rented: false,
    image: "/images/theballadofsongbirdsandsnakes.jpg",
  },
  {
    title: "The Midnight Library",
    author: "Matt Haig",
    year: 2020,
    genre: "Fiction",
    isbn: "9780525559474",
    rented: false,
    image: "/images/themidnightlibrary.jpg",
  },
  {
    title: "Lessons in Chemistry",
    author: "Bonnie Garmus",
    year: 2022,
    genre: "Historical Fiction",
    isbn: "9780385547345",
    rented: false,
    image: "/images/lessonsinchemistry.jpg",
  },
  {
    title: "The Covenant of Water",
    author: "Abraham Verghese",
    year: 2023,
    genre: "Literary Fiction",
    isbn: "9780802162175",
    rented: false,
    image: "/images/thecovenantofwater.jpg",
  },
  {
    title: "Happy Place",
    author: "Emily Henry",
    year: 2023,
    genre: "Romance",
    isbn: "9780593441275",
    rented: false,
    image: "/images/happyplace.jpg",
  },
  {
    title: "A Court of Thorns and Roses",
    author: "Sarah J. Maas",
    year: 2015,
    genre: "Fantasy",
    isbn: "9781619634442",
    rented: false,
    image: "/images/acotar.jpg",
  },
  {
    title: "The Seven Husbands of Evelyn Hugo",
    author: "Taylor Jenkins Reid",
    year: 2017,
    genre: "Historical Fiction",
    isbn: "9781501161933",
    rented: false,
    image: "/images/evelynhugo.jpg",
  },
  {
    title: "The Subtle Art of Not Giving a F*ck",
    author: "Mark Manson",
    year: 2016,
    genre: "Self-help",
    isbn: "9780062457714",
    rented: false,
    image: "/images/subtleart.jpg",
  },
  {
    title: "The Psychology of Money",
    author: "Morgan Housel",
    year: 2020,
    genre: "Finance",
    isbn: "9780857197689",
    rented: false,
    image: "/images/psychologyofmoney.jpg",
  },
  {
    title: "Verity",
    author: "Colleen Hoover",
    year: 2018,
    genre: "Thriller",
    isbn: "9781538724739",
    rented: false,
    image: "/images/verity.jpg",
  },
  {
    title: "The Girl on the Train",
    author: "Paula Hawkins",
    year: 2015,
    genre: "Thriller",
    isbn: "9781594634024",
    rented: false,
    image: "/images/thegirlontrain.jpg",
  },
  {
    title: "The Alchemist",
    author: "Paulo Coelho",
    year: 1988,
    genre: "Fiction",
    isbn: "9780062315007",
    rented: false,
    image: "/images/thealchemist.jpg",
  },
  {
    title: "The Hunger Games",
    author: "Suzanne Collins",
    year: 2008,
    genre: "Dystopian",
    isbn: "9780439023481",
    rented: false,
    image: "/images/thehungergames.jpg",
  },
  {
    title: "Where the Crawdads Sing",
    author: "Delia Owens",
    year: 2018,
    genre: "Mystery",
    isbn: "9780735219106",
    rented: false,
    image: "/images/coward.jpg",
  },
  {
    title: "The Fault in Our Stars",
    author: "John Green",
    year: 2012,
    genre: "Young Adult",
    isbn: "9780525478812",
    rented: false,
    image: "/images/stars.jpg",
  },
  {
    title: "Divergent",
    author: "Veronica Roth",
    year: 2011,
    genre: "Sci-fi",
    isbn: "9780062024039",
    rented: false,
    image: "/images/divergent.jpg",
  },
  {
    title: "The 48 Laws of Power",
    author: "Robert Greene",
    year: 1998,
    genre: "Self-help",
    isbn: "9780140280197",
    rented: false,
    image: "/images/power.jpg",
  },
];

// ------------------ Seed function ------------------
const seedBooks = async () => {
  try {
    await Book.deleteMany(); // clear existing books
    await Book.insertMany(books);
    console.log("Books seeded successfully!");
    mongoose.connection.close();
  } catch (err) {
    console.error("Error seeding books:", err);
  }
};

seedBooks();
