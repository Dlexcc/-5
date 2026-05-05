// Переменые
let name = 'Ruslan';      // let: блочная область видимости, можно переназначить
var name2 = 'Temirbek';   // var: функция или глобальная область видимости, можно переназначить
const name3 = 'Chinargul';// const: блочная область видимости, нельзя переназначить

// В JavaScript есть шесть простых типов данных и один сложный тип (object)
let str = 'Ruslan';       // string: хранит текст
let num = 5;              // number: хранит число (целое или дробное)
let bool = true;          // boolean: логическое значение true/false
let nul = null;           // null: специально заданное "нет значения"
let und = undefined;      // undefined: переменная объявлена, но не имеет значения

let obj = {
    name: 'Temirbek',
    age: 19,
    bu: false,
    work: {
        name: 'Geeks',
        old: 1,
    }
};
// object: сложный тип, который хранит набор свойств и значений

console.log(obj); // выводит объект obj в консоль разработчика
