---
title: JavaScript 学习记录
date: 2026-12-07 17:43:07
categories:
  - 编程
  - 前端
tags:
  - Javascript
comments: true
---

# JavaScript 学习记录

## 一、初步认识 JavaScript

最近开始学习 JavaScript，之前对它的了解其实不多，只知道它是一种网页开发中经常使用的编程语言。学习之后才发现，JavaScript 在网页中主要负责实现各种交互功能，比如点击按钮弹出提示框、切换图片、输入信息后进行判断等。

我们平时接触的网页一般由 HTML、CSS 和 JavaScript 三部分组成。HTML 负责网页的基本结构，CSS 负责页面的样式，而 JavaScript 主要负责网页的动态效果。三者结合起来，才能让网页不仅好看，而且能够进行各种操作。

JavaScript 的引入方式主要有三种，分别是行内引入、内部引入和外部引入。刚开始练习的时候，我使用得比较多的是内部引入，不过在实际开发中，还是外部引入更加方便，可以让代码看起来更加整洁。

## 二、变量和数据类型

变量是学习 JavaScript 首先要掌握的内容。简单来说，变量就是用来存储数据的容器。

JavaScript 中常见的变量声明方式有 var、let 和 const。

```javascript
var name = "小明";
let age = 20;
const school = "某某大学";
```

其中，var 是比较早期的声明方式，let 用来声明可以重新赋值的变量，const 用来声明不能重新赋值的变量。现在编写代码时，一般更推荐使用 let 和 const。

JavaScript 常见的数据类型有：

- Number：数字类型，例如 10、3.14。
- String：字符串类型，例如 "hello"。
- Boolean：布尔类型，只有 true 和 false。
- Undefined：变量声明了但没有赋值。
- Null：表示空值。
- Object：对象类型，可以保存多个相关的数据。

可以使用 typeof 来查看变量的数据类型：

```javascript
let age = 20;
let name = "小明";
let isStudent = true;

console.log(typeof age);
console.log(typeof name);
console.log(typeof isStudent);
```

学习这一部分时，我觉得比较容易混淆的是 undefined 和 null。它们都和没有数据有关，但是实际含义不太一样。undefined 通常表示变量还没有被赋值，而 null 一般是主动设置的空值。

## 三、运算符和流程控制

JavaScript 中的运算符和之前接触过的其他编程语言有很多相似的地方，主要包括算术运算符、赋值运算符、比较运算符和逻辑运算符。

例如：

```javascript
let a = 10;
let b = 5;

console.log(a + b);
console.log(a - b);
console.log(a * b);
console.log(a / b);
```

比较运算符可以用来判断两个数据之间的关系，比如大于、小于和是否相等。这里有一个需要注意的地方，就是 `==` 和 `===` 的区别。前者在比较时可能进行类型转换，而后者会同时比较数据类型和值。平时写代码时，我觉得使用 `===` 更不容易出错。

流程控制主要包括 if...else、switch、for 和 while 等语句。

例如，判断一个学生的成绩：

```javascript
let score = 85;

if (score >= 90) {
    console.log("优秀");
} else if (score >= 60) {
    console.log("及格");
} else {
    console.log("不及格");
}
```

循环语句则可以让一段代码重复执行：

```javascript
for (let i = 1; i <= 5; i++) {
    console.log(i);
}
```

这部分内容整体上不算特别难，和之前学习过的程序设计基础比较相似，主要还是需要多写代码，熟悉不同语句的使用方法。

## 四、函数的学习

函数可以把一段经常使用的代码单独拿出来，需要的时候直接调用，这样就不用重复编写相同的代码。

例如：

```javascript
function add(a, b) {
    return a + b;
}

let result = add(10, 20);

console.log(result);
```

这里的 add 就是一个函数，a 和 b 是函数的参数，return 用来返回计算结果。

除了普通函数，JavaScript 还有一种比较常见的写法，就是箭头函数。

```javascript
const add = (a, b) => {
    return a + b;
};

console.log(add(5, 10));
```

箭头函数的写法更加简洁，在现在的 JavaScript 代码中经常可以看到。

另外，函数还有作用域的概念。简单理解就是变量并不是在任何地方都能使用的，在函数内部声明的变量通常只能在函数内部使用。

学习函数之后，我感觉代码的结构会变得清楚很多。特别是当程序内容比较多的时候，把不同功能封装成函数，后面修改起来也更加方便。

## 五、数组和对象

### 5.1 数组

数组主要用来保存一组数据，比如学生成绩、商品名称等。

```javascript
let scores = [85, 90, 78, 95];

console.log(scores[0]);
console.log(scores[1]);
```

数组的下标从 0 开始，这一点刚开始容易忘记。

JavaScript 中有很多常用的数组方法：

```javascript
let arr = [1, 2, 3];

// 添加元素
arr.push(4);

// 删除最后一个元素
arr.pop();

// 获取数组长度
console.log(arr.length);

// 遍历数组
arr.forEach(function(item) {
    console.log(item);
});
```

除此之外，还有 map()、filter()、find() 等方法。map() 可以对数组中的每个元素进行处理，filter() 可以筛选符合条件的数据。

### 5.2 对象

对象可以用来保存一组有关联的数据。比如一个学生不仅有姓名，还有年龄、性别和成绩等信息。

```javascript
let student = {
    name: "小明",
    age: 20,
    score: 90
};

console.log(student.name);
console.log(student.age);
```

对象中的数据可以通过属性名访问，也可以修改和添加属性。

```javascript
student.age = 21;
student.gender = "男";

console.log(student);
```

我觉得数组和对象在实际开发中都非常重要。数组适合保存多个同类型的数据，而对象适合把一个事物的不同信息组织在一起。两者结合使用，就可以完成很多比较实用的数据处理操作。

## 六、DOM 操作

DOM 是 JavaScript 中比较重要的一部分，全称是文档对象模型。简单来说，就是浏览器把 HTML 页面转换成一种可以被 JavaScript 操作的结构，我们可以通过 JavaScript 获取页面中的元素，然后修改它们的内容、样式和属性。

例如，页面中有一个标题：

```html
<h2 id="title">原来的标题</h2>
```

通过 JavaScript 可以获取这个标题并修改内容：

```javascript
let title = document.getElementById("title");

title.innerHTML = "修改后的标题";
```

除了 getElementById()，还可以使用 querySelector() 和 querySelectorAll() 等方法获取页面元素。

也可以修改元素的样式：

```javascript
let title = document.querySelector("#title");

title.style.color = "red";
title.style.fontSize = "30px";
```

DOM 操作让我觉得 JavaScript 变得更加直观，因为之前写的代码大多是在控制台输出结果，而学习 DOM 之后，就可以直接看到网页发生变化。

## 七、事件处理

事件就是用户在网页中进行的一些操作，例如点击鼠标、输入文字、移动鼠标等。

JavaScript 可以监听这些事件，并在事件发生时执行对应的代码。

例如，给按钮添加点击事件：

```html
<button id="btn">点击按钮</button>
```

```javascript
let btn = document.getElementById("btn");

btn.addEventListener("click", function() {
    alert("按钮被点击了！");
});
```

常见的事件还有：

- click：鼠标点击事件。
- mouseover：鼠标移入事件。
- mouseout：鼠标移出事件。
- keydown：键盘按下事件。
- input：输入内容发生变化时触发。
- submit：表单提交事件。

通过事件处理，可以让网页根据用户的操作产生不同的反应。我认为这也是 JavaScript 最有意思的地方之一，因为可以通过比较简单的代码实现一些看得见的交互效果。

## 八、JavaScript 中的一些常用功能

除了前面学习的基础内容，JavaScript 还有一些经常会用到的功能。

### 8.1 字符串处理

字符串主要用于处理文本信息，常用的方法有：

```javascript
let str = "Hello JavaScript";

console.log(str.length);
console.log(str.toUpperCase());
console.log(str.toLowerCase());
console.log(str.includes("Java"));
```

这些方法可以用来获取字符串长度、转换大小写以及判断是否包含某段内容。

### 8.2 日期和数学对象

JavaScript 提供了 Date 和 Math 两个常用对象。

```javascript
let date = new Date();

console.log(date.getFullYear());
console.log(date.getMonth() + 1);
console.log(date.getDate());
```

Math 则可以完成一些数学运算：

```javascript
console.log(Math.max(10, 20, 30));
console.log(Math.min(10, 20, 30));
console.log(Math.round(3.6));
console.log(Math.random());
```

### 8.3 定时器

JavaScript 中可以使用定时器实现延迟执行或者重复执行。

```javascript
setTimeout(function() {
    console.log("三秒后执行");
}, 3000);
```

setInterval() 则可以按照一定的时间间隔重复执行代码，例如实现简单的计时器。

## 九、异步编程的初步认识

在学习 JavaScript 的过程中，还接触到了异步编程。刚开始对这个概念不是特别理解，后来发现它主要是为了解决一些需要等待的操作，比如从服务器获取数据。

JavaScript 中常见的异步处理方式有回调函数、Promise 和 async/await。

Promise 可以用来表示一个异步操作最终完成或者失败的结果。

```javascript
let promise = new Promise((resolve, reject) => {
    let success = true;

    if (success) {
        resolve("操作成功");
    } else {
        reject("操作失败");
    }
});

promise.then(result => {
    console.log(result);
}).catch(error => {
    console.log(error);
});
```

async 和 await 则可以让异步代码写起来更加简单。

```javascript
async function getData() {
    let result = await promise;
    console.log(result);
}

getData();
```

这一部分目前还没有完全掌握，特别是异步任务的执行顺序，有时候还是容易弄混。不过我觉得这是以后进行前端开发必须掌握的内容，后面还需要多练习。

## 十、学习总结与个人感想

经过这段时间的学习，我对 JavaScript 有了比之前更加清楚的认识。从最开始的变量、数据类型，到后面的函数、数组、对象，再到 DOM 操作和事件处理，感觉知识点之间其实是有联系的。

刚开始学习的时候，我觉得 JavaScript 和之前接触的编程语言差不多，只需要记住基本语法就可以了。但是实际练习之后发现，真正写代码时还是会遇到不少问题。例如数组下标容易写错，函数参数有时候会弄混，获取 DOM 元素时也可能因为选择器写错而无法获取到对应内容。

我觉得学习 JavaScript 不能只看书或者记笔记，更重要的是自己动手敲代码。很多知识点看起来很简单，但只有真正写出来、运行起来，才能知道自己是不是真的理解了。

另外，通过 DOM 和事件处理的学习，我也开始理解网页中的一些交互功能是如何实现的。以前觉得网页上的各种按钮、弹窗和动态效果都比较复杂，现在知道其中很多功能都可以通过 JavaScript 实现，这也提高了我继续学习前端开发的兴趣。

目前我掌握的还主要是 JavaScript 的基础知识，对于异步编程、原型链等内容还需要继续深入学习。接下来希望能够多做一些实际的小练习，比如简单的计算器、待办事项列表和学生信息展示页面，把学到的知识真正运用起来。

总的来说，这次学习让我认识到 JavaScript 是一门非常实用的语言，也让我对前端开发产生了更多兴趣。后面还需要继续积累经验，争取能够独立完成一些简单的网页项目。
