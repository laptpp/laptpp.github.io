---
title: JavaScript 后续知识点学习记录
comments: true
date: 2026-12-09 20:41:18
categories:
  - 编程
  - 前端
tags:
  - Javascript
---

# JavaScript 后续知识点学习记录

在学习了 JavaScript 的基础语法、函数、数组、对象以及 DOM 操作之后，我又继续了解了一些 JavaScript 中比较重要的知识点。相比之前的内容，这部分知识稍微有一些难度，但也让我对 JavaScript 有了更进一步的认识。

## 一、变量作用域

在学习变量的时候，我发现变量并不是在任何地方都可以使用的，这就涉及到了作用域。

JavaScript 中常见的作用域有全局作用域、函数作用域和块级作用域。

- 全局作用域：在函数外部定义的变量，在很多地方都可以访问。
- 函数作用域：在函数内部定义的变量，一般只能在函数内部使用。
- 块级作用域：使用 let 和 const 在代码块中定义的变量，只能在当前代码块中使用。

例如：

```javascript
let a = 10;

function test() {
    let b = 20;
    console.log(a); // 可以访问
    console.log(b); // 可以访问
}

test();

console.log(a); 
// console.log(b); 这里无法访问
```

通过这部分学习，我也进一步理解了为什么有时候在函数外面无法使用函数内部定义的变量。

## 二、变量提升和变量声明

JavaScript 中还有一个比较容易混淆的知识点，就是变量提升。

简单来说，变量提升就是在代码执行之前，JavaScript 会先处理变量和函数的声明。

例如：

```javascript
console.log(a);
var a = 10;
```

使用 var 声明变量时，这段代码不会直接报错，而是输出 undefined。

但是如果把 var 换成 let：

```javascript
console.log(a);
let a = 10;
```

就会出现错误。

通过学习，我了解到 var、let 和 const 都可以用来声明变量，但它们之间还是有区别的。现在写代码时，我会尽量使用 let 和 const，减少使用 var。

## 三、ES6 常用语法

ES6 是 JavaScript 的一个重要版本，里面增加了很多比较方便的语法。平时看到的一些代码也经常会使用到这些写法。

**1. 箭头函数**

箭头函数可以让函数的写法更加简洁。

```javascript
// 普通函数
function add(a, b) {
    return a + b;
}

// 箭头函数
const add = (a, b) => {
    return a + b;
};
```

**2. 模板字符串**

以前拼接字符串时，经常需要使用加号，现在可以使用反引号来写模板字符串。

```javascript
let name = "小明";
let age = 20;

console.log(`我的名字是${name}，今年${age}岁`);
```

这种写法看起来更加直观，也比较方便。

**3. 解构赋值**

解构赋值可以直接从数组或者对象中取出需要的数据。

```javascript
let arr = [10, 20, 30];
let [a, b, c] = arr;

console.log(a); // 10
console.log(b); // 20
```

我觉得这些语法虽然不难，但是在实际编写代码时确实能够提高效率。

## 四、JSON 数据格式

JSON 是一种常见的数据交换格式，在前后端数据传递中经常会用到。

JSON 的格式和 JavaScript 对象比较相似，通常使用键值对的形式保存数据。

例如：

```javascript
let user = {
    name: "小明",
    age: 20
};
```

JavaScript 中常用的 JSON 方法有两个：

```javascript
// 将对象转换成 JSON 字符串
let str = JSON.stringify(user);

// 将 JSON 字符串转换成对象
let obj = JSON.parse(str);
```

通过这部分学习，我知道了 JSON 在数据传递中的作用，也了解了对象和 JSON 字符串之间的转换方法。

## 五、错误处理

在编写程序时，有时候代码可能会出现错误。如果不进行处理，程序就可能无法按照预期运行。

JavaScript 中可以使用 try...catch 来处理错误。

```javascript
try {
    let result = a + b;
    console.log(result);
} catch (error) {
    console.log("程序出现错误");
}
```

其中，try 中放置可能出现错误的代码，catch 用来捕获错误。

这种方式可以帮助我们发现程序中的问题，也能避免一些错误直接影响后续代码的执行。

## 六、JavaScript 模块化

当一个项目中的代码越来越多时，如果全部写在一个文件中，就会显得比较混乱。

因此，JavaScript 提供了模块化的写法，可以把不同功能的代码放在不同文件中，再根据需要引入。

例如，在一个文件中导出函数：

```javascript
// add.js
export function add(a, b) {
    return a + b;
}
```

在另一个文件中引入：

```javascript
// main.js
import { add } from "./add.js";

console.log(add(10, 20));
```

通过这种方式，可以让代码结构更加清晰，也方便后期修改和维护。

## 七、学习总结与个人感想

通过这一阶段的学习，我对 JavaScript 有了更加深入的了解。之前学习的主要是一些基础语法和简单的网页交互，而这次接触的作用域、ES6 语法、JSON、错误处理和模块化，让我认识到 JavaScript 不仅可以用来完成简单的页面效果，还可以处理更加复杂的程序逻辑。

其中，我觉得 ES6 的一些新语法比较实用，比如箭头函数和模板字符串，写起来更加简洁。不过，变量提升、作用域这些内容刚开始理解起来还是有一点困难，需要结合代码多练习几次。

目前这些知识我还不能说已经完全掌握，尤其是在实际项目中应该如何灵活使用，还需要继续积累经验。接下来我也会尝试把学到的知识运用到一些简单的小项目中，通过实际操作来加深理解。