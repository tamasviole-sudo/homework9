// ЗАДАНИЕ 1
const name = prompt("Введите имя:", "Иван");
const age = parseInt(prompt("Введите возраст:", "25"));
const subject = prompt("Введите предмет:", "Математика");
const grade = prompt("Введите оценку:", "5");

let student = { name, age, subject, grade };
console.log("=== ЗАДАНИЕ 1 ===");
console.log("Исходный объект:", student);
student.age += 5;
console.log("После увеличения возраста на 5:", student);

// ЗАДАНИЕ 2
const movies = [
    { title: "Начало", director: "Кристофер Нолан", year: 2010, genre: "фантастика" },
    { title: "Форрест Гамп", director: "Роберт Земекис", year: 1994, genre: "драма" },
    { title: "Криминальное чтиво", director: "Квентин Тарантино", year: 1994, genre: "боевик" },
    { title: "Зеленая миля", director: "Фрэнк Дарабонт", year: 1999, genre: "триллер" },
    { title: "Жизнь прекрасна", director: "Роберто Бениньи", year: 1997, genre: "комедия/драма" }
];
console.log("\n=== ЗАДАНИЕ 2 ===");
console.log("Режиссёр второго фильма:", movies[1].director);
console.log("Жанр четвёртого фильма:", movies[3].genre);

// ЗАДАНИЕ 3
let shoppingList = ["яблоки", "бананы", "молоко", "сыр", "хлеб", "шоколад"];
console.log("\n=== ЗАДАНИЕ 3 ===");
console.log("Исходный список:", shoppingList);
shoppingList.unshift("апельсины");
console.log("После добавления в начало:", shoppingList);
shoppingList.pop();
console.log("После удаления последнего:", shoppingList);
shoppingList.splice(2, 1, "творог", "печенье");
console.log("После замены третьего элемента на два новых:", shoppingList);

// ЗАДАНИЕ 4
const numbers = [52, 31, 9, 85, 31, 45];
let sum = 0, i = 0;
while (i < numbers.length) {
    sum += numbers[i];
    i++;
}
console.log("\n=== ЗАДАНИЕ 4 ===");
console.log(`Сумма чисел: ${sum}`); // 253

// ЗАДАНИЕ 5
const books = [
    { title: "To Kill a Mockingbird", author: "Harper Lee", numberOfPages: 281, genre: "Fiction", awards: ["Pulitzer Prize", "Brotherhood Award", "Paperback of the Year"] },
    { title: "1984", author: "George Orwell", numberOfPages: 328, genre: "Dystopian", awards: ["Prometheus Hall of Fame Award", "Time's Top 100 Novels"] },
    { title: "The Great Gatsby", author: "F. Scott Fitzgerald", numberOfPages: 180, genre: "Classic", awards: ["Modern Library's Top 100", "National Book Award Nominee"] },
    { title: "Moby Dick", author: "Herman Melville", numberOfPages: 635, genre: "Adventure", awards: ["Regarded as a Great American Novel", "Part of the Western Canon"] },
    { title: "Pride and Prejudice", author: "Jane Austen", numberOfPages: 432, genre: "Romance", awards: ["BBC's Big Read", "Guardian's 100 Best Novels"] }
];
console.log("\n=== ЗАДАНИЕ 5 ===");
for (let idx = 0; idx < books.length; idx++) {
    const book = books[idx];
    console.log(`**Название:** ${book.title}, Автор: ${book.author}, Количество страниц: ${book.numberOfPages}, Жанр: ${book.genre}`);
    console.log("**Награды:**");
    for (let a = 0; a < book.awards.length; a++) {
        console.log(`- ${book.awards[a]}`);
    }
    if (idx !== books.length - 1) console.log("---");
}