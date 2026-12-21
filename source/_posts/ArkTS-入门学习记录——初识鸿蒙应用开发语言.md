---
title: ArkTS 入门学习记录——初识鸿蒙应用开发语言
comments: true
date: 2026-12-21 21:47:12
categories:
  - 编程
  - 前端
  - 鸿蒙开发
tags:
  - ArkTS
---

# ArkTS 入门学习记录——初识鸿蒙应用开发语言

最近开始接触华为鸿蒙应用开发，在学习过程中，我逐渐认识到 ArkTS 这门开发语言。之前学习过一段时间的 C 语言和 JavaScript，所以刚开始接触 ArkTS 时，感觉有些语法并不陌生，但也有一些新的内容需要重新理解。

ArkTS 是华为推出的应用开发语言，它以 TypeScript 为基础，并针对鸿蒙应用开发进行了扩展和优化。除了基本的程序逻辑之外，它还可以配合鸿蒙的声明式开发框架来编写应用界面。

这篇博客主要记录我目前学习到的一些 ArkTS 基础语法。

## 一、变量声明

ArkTS 中可以使用 let 和 const 来声明变量，这一点和 JavaScript 比较相似。

- let：用于声明变量，后续可以修改变量的值。
- const：用于声明常量，声明之后不能重新赋值。

例如：

```typescript
let name: string = "小明";
let age: number = 18;

const school: string = "武昌首义学院";

age = 19;

console.log(name);
console.log(age);
console.log(school);
```

和普通 JavaScript 相比，ArkTS 在变量声明时还可以明确指定数据类型，例如 `string` 表示字符串，`number` 表示数字。

这样做的好处是可以让代码中的数据类型更加明确，也能减少一些因为类型不正确而产生的问题。

## 二、基本数据类型

ArkTS 支持多种数据类型，常见的有：

- string：字符串类型。
- number：数字类型。
- boolean：布尔类型，只有 true 和 false 两种值。
- void：通常表示函数没有返回值。
- null 和 undefined：表示空值或尚未定义的值。

例如：

```typescript
let username: string = "Tom";
let age: number = 20;
let isStudent: boolean = true;

console.log(username);
console.log(age);
console.log(isStudent);
```

在实际编写代码时，合理使用类型声明，可以让程序更加清晰。

## 三、数组

数组主要用于保存多个相同类型的数据。

ArkTS 中可以通过两种常见方式声明数组：

```typescript
let numbers: number[] = [10, 20, 30];

let names: Array<string> = ["张三", "李四", "王五"];
```

可以通过数组下标访问其中的元素，也可以使用 push() 方法添加新的数据。

```typescript
let scores: number[] = [80, 90, 85];

scores.push(95);

console.log(scores[0]);
console.log(scores);
```

这部分内容和之前学习的 JavaScript 比较接近，理解起来相对容易。

## 四、条件判断和循环语句

ArkTS 的条件判断和循环语句与 JavaScript、C 语言有很多相似之处。

例如，if...else 可以用于条件判断：

```typescript
let score: number = 85;

if (score >= 90) {
    console.log("优秀");
} else if (score >= 60) {
    console.log("及格");
} else {
    console.log("不及格");
}
```

for 循环可以用来重复执行一段代码：

```typescript
for (let i: number = 0; i < 5; i++) {
    console.log(i);
}
```

此外，还有 while 循环和 switch 条件语句等。

这些内容在之前学习 C 语言时已经接触过，所以整体并不陌生。

## 五、函数

函数是程序中非常重要的一部分，可以将重复使用的代码封装起来，方便后续调用。

ArkTS 中可以通过 function 关键字定义函数，同时也可以指定参数类型和返回值类型。

```typescript
function add(a: number, b: number): number {
    return a + b;
}

let result: number = add(10, 20);

console.log(result);
```

其中，`a: number` 和 `b: number` 表示两个参数都是数字类型，最后的 `: number` 表示函数返回一个数字。

除了普通函数之外，ArkTS 也支持箭头函数：

```typescript
const add = (a: number, b: number): number => {
    return a + b;
};
```

箭头函数的写法更加简洁，在实际开发中也比较常见。

## 六、接口和类

在学习 ArkTS 的过程中，我还接触到了接口和类，这部分内容和之前学习的 JavaScript 基础语法有一些区别。

**1. 接口（interface）**

接口主要用于规定对象应该具备哪些属性和类型。

```typescript
interface Student {
    name: string;
    age: number;
}

let student: Student = {
    name: "小明",
    age: 20
};
```

通过接口，可以让对象的数据结构更加明确。

**2. 类（class）**

类可以理解为创建对象的一种模板，里面可以定义属性和方法。

```typescript
class Person {
    name: string;
    age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }

    sayHello(): void {
        console.log("你好，我叫" + this.name);
    }
}

let person = new Person("小明", 20);

person.sayHello();
```

这里使用 constructor 定义构造函数，在创建对象时可以给属性赋值。

通过类的学习，也让我对面向对象编程有了进一步的认识。

## 七、鸿蒙开发中的装饰器

这是我在学习 ArkTS 时接触到的一个比较有特点的内容。

在鸿蒙应用开发中，经常可以看到一些以 @ 开头的代码，例如：

- @Entry
- @Component
- @State
- @Prop
- @Builder

这些并不是普通的变量或者函数，而是装饰器，用来为类、属性或其他程序结构添加特定的功能和含义。

例如：

```typescript
@Entry
@Component
struct Index {
    @State message: string = "Hello HarmonyOS";

    build() {
        Column() {
            Text(this.message)
                .fontSize(24)
        }
    }
}
```

这段代码是一个比较简单的鸿蒙页面。

其中：

- @Entry：表示这是一个页面入口组件。
- @Component：表示定义一个自定义组件。
- @State：表示声明一个状态变量，当状态发生变化时，相关界面可以自动更新。
- struct Index：定义了一个名为 Index 的自定义组件。
- build()：用于描述组件的界面结构。
- Column()：表示纵向排列的布局容器。
- Text()：用于显示文本内容。

刚开始看到这些代码时，感觉和之前学习的普通 JavaScript 有很大区别。尤其是 build() 里面直接使用 Column、Text 等组件来描述界面，让我对鸿蒙的声明式 UI 开发有了初步认识。

## 八、ArkTS 中的常见 UI 组件

在鸿蒙应用开发中，除了编写普通的程序逻辑，还需要使用各种组件来构建页面。

目前接触到的一些常见组件包括：

- Text：用于显示文本。
- Button：用于创建按钮。
- Image：用于显示图片。
- Column：纵向布局。
- Row：横向布局。
- Stack：层叠布局。
- TextInput：用于输入文本。

例如：

```typescript
@Entry
@Component
struct Index {
    build() {
        Column() {
            Text("欢迎使用鸿蒙应用")
                .fontSize(24)

            Button("点击按钮") {
                console.log("按钮被点击了");
            }
        }
        .width("100%")
        .height("100%")
        .justifyContent(FlexAlign.Center)
    }
}
```

这段代码创建了一个简单的页面，上面显示一段文字，下面有一个按钮。点击按钮后，会在控制台输出相应的信息。

通过这种方式，不需要像传统网页开发那样手动编写 HTML 和 CSS，就可以使用 ArkTS 描述页面结构和部分样式。

## 九、学习总结与个人感想

通过这段时间的学习，我对 ArkTS 有了一个初步的认识。

由于之前学习过 C 语言和 JavaScript，所以在接触变量、数据类型、数组、函数和循环这些基础内容时，并没有遇到特别大的困难。不过，ArkTS 和普通 JavaScript 还是存在一些区别，尤其是在类型约束和鸿蒙开发框架方面，需要花一些时间去适应。

让我印象比较深的是鸿蒙的声明式 UI 开发方式。以前接触网页开发时，主要是通过 HTML、CSS 和 JavaScript 来实现页面，而现在使用 ArkTS，可以直接通过组件的方式描述页面结构。这种开发方式刚开始有些不习惯，但看过几个简单的例子之后，感觉还是比较直观的。

目前我对 ArkTS 的掌握还停留在入门阶段，能够看懂一些简单的代码，也能尝试编写基础页面，但对于组件之间的关系、状态管理以及更复杂的页面交互，还需要继续学习。

接下来准备结合实际的鸿蒙开发项目，把这些基础语法真正运用起来，而不是只停留在看懂代码的阶段。