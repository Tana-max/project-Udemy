let money = prompt ("Ваш бюджет на месяц?");
let time = prompt ("Введите дату в формате YYYY-MM-DD");
console.log (money);
console.log(time);
/*let a = prompt("Введите обязательную статью расходов в этом месяце", '');
let b = prompt("Во сколько обойдется?", '');
let a2 = prompt("Введите обязательную статью расходов в этом месяце", '');
let b2 = prompt("Во сколько обойдется?", '');*/

let appData = {
    budget: money,
    timeData: time,
    expenses: {},
    optionalExpenses: 2,
    income: 1,
    savings: false
}
let a1 = prompt("Введите обязательную статью расходов в этом месяце", ''),
	a2 = prompt("Во сколько обойдется?", ''),
	a3 = prompt("Введите обязательную статью расходов в этом месяце", ''),
	a4 = prompt("Во сколько обойдется?", '');

appData.expenses[a1] = a2;
appData.expenses[a3] = a4;
console.log (appData)
alert ("Бюджет на 1 день " + appData.budget/30)

