let book = {
    title: 1,
    author: 2,
    year: 26,
    getInfo:function(){
        console.log('книга:',this.title, 'автор -',this.author)
    }
}
console.log(book.title, book.author)
book.getInfo()


const students = [
  { name: 'Levan', score: 85 },
  { name: 'Eduard', score: 78 },
  { name: 'Stas', score: 92 },
  { name: 'Mono', score: 88 }
]
for (let i = 0; i < students.length; i++) {
  if (students[i].score > 80) {
    console.log(students[i].name, students[i].score);
  }
}


const calculator = {
  add:function(a, b) {
    return a + b;
  },
  sub:function(a, b) {
    return a - b;
  },
  mul:function(a, b) {
    return a * b;
  },
  div:function(a, b) {
    if (b === 0) {
      return "на 0 кто делит?"
    }
    return a / b;
  }
}
console.log(calculator.add(4, 66), calculator.sub(5, 65), calculator.mul(7, 8), calculator.div(5, 0))

/////////////////////////////

let user = {
  name: "mono",
  age: 18,
  email: 'mail',
  city: "New"
}
user.isAdmin = 'true'
delete user.email
console.log(user)

let car = {
  name: 'mersedes',
  engine :{
    power: 200,
    type: 'diesel'
  }
}
console.log(car.name, car.engine.type,'Капитально мощный', car.engine.power, 'л.с.')


let products = [
    { name: "Молоко", price: 60 },
    { name: "Хлеб", price: 40 },
    { name: "Сыр", price: 200 }
];
let sum = 0
products.forEach(el => {
  if (el.price > 80){
    console.log(el.name, el.price)
  }
  sum+=el.price
})
console.log(sum/products.length)
products.push({name: 'Масло', price:'30'})



let hospital = [
    {name: "Палаты с пациентами", temperature: 12},
    {name: "Кабинет главврача", temperature: 23},
    {name: "Операционная", temperature: 21}
];
hospital.push({name: 'Крематорий', temperature: 35})
hospital.forEach(el => {
    if(el.temperature>18){
      console.log('Температура выше 18:', el.name, el.temperature,)
    }
})
sum = 0
for (let place of hospital){
    sum+=place.temperature
}
console.log ('Средняя температура по больнице:',Math.floor(sum/hospital.length))