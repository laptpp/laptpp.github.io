---
title: ArkTS 入门学习记录（二）——组件使用与页面交互
comments: true
date: 2026-12-22 21:43:13
categories:
  - 编程
  - 前端
  - 鸿蒙开发
tags:
  - ArkTS
---

# ArkTS 入门学习记录（二）——组件使用与页面交互

在上一篇学习记录中，我初步了解了 ArkTS 的基本语法，包括变量、数据类型、函数、数组、类以及鸿蒙开发中常见的装饰器和 UI 组件。

这段时间继续学习鸿蒙应用开发，我开始接触更多实际的页面编写内容。相比之前只了解基本语法，这一阶段更加注重如何使用组件搭建页面，以及如何让页面能够根据用户的操作产生变化。

下面记录一下这段时间学习到的几个主要知识点。

## 一、组件属性和样式设置

在鸿蒙开发中，创建组件只是第一步，还需要通过设置属性来调整组件的大小、颜色、位置和其他显示效果。

例如，之前使用 Text 组件时，只是简单地显示一段文字。实际上，还可以通过一些方法来设置它的样式。

```typescript
@Entry
@Component
struct Index {
    build() {
        Column() {
            Text("Hello HarmonyOS")
                .fontSize(24)
                .fontColor(Color.Blue)
                .fontWeight(FontWeight.Bold)
        }
        .width("100%")
        .height("100%")
        .justifyContent(FlexAlign.Center)
    }
}
```

这里使用了几个比较常见的属性：

- fontSize：设置文字大小。
- fontColor：设置文字颜色。
- fontWeight：设置文字粗细。
- width：设置组件宽度。
- height：设置组件高度。
- justifyContent：设置布局内容在主轴上的排列方式。

通过这些属性，可以对页面进行比较直观的调整。

我发现鸿蒙中的组件样式设置和之前学习的 CSS 有一些相似之处，不过具体的使用方式还是有所区别，需要慢慢熟悉。

## 二、状态管理与 @State 装饰器

这是这一阶段学习中比较重要的一个知识点。

在实际应用中，页面上的内容并不是固定不变的。例如，点击按钮后数字发生变化，或者修改输入框中的内容后，页面也跟着更新。

这就涉及到了状态管理。

在 ArkTS 的声明式 UI 开发中，可以使用 @State 装饰器来声明状态变量。

例如：

```typescript
@Entry
@Component
struct Index {
    @State count: number = 0;

    build() {
        Column() {
            Text("当前数字：" + this.count)
                .fontSize(24)

            Button("点击增加")
                .onClick(() => {
                    this.count++;
                })
        }
    }
}
```

这段代码实现了一个简单的计数器。

刚开始 count 的值为 0，每点击一次按钮，数字就会增加 1。由于 count 使用了 @State 装饰器，所以当它的值发生变化时，相关界面也会自动更新。

通过这个例子，我对鸿蒙的状态管理有了初步认识。以前编写普通程序时，变量发生变化主要影响的是程序中的数据，而在声明式 UI 开发中，数据变化还可以直接反映到界面上。

## 三、事件处理

一个完整的应用页面不能只有文字和图片，还需要能够响应用户的操作。

例如点击按钮、输入文字、选择选项等，这些都属于事件处理的范畴。

在 ArkTS 中，可以通过 onClick() 等方法监听用户的操作。

例如：

```typescript
@Entry
@Component
struct Index {
    @State message: string = "还没有点击按钮";

    build() {
        Column() {
            Text(this.message)
                .fontSize(20)

            Button("点击我")
                .onClick(() => {
                    this.message = "按钮已经被点击了";
                })
        }
    }
}
```

这里通过 onClick() 监听按钮的点击事件。当用户点击按钮时，就会执行里面的代码，将 message 的内容修改。

除了点击事件之外，还可以接触到其他常见事件，例如：

- onChange：监听输入内容等数据的变化。
- onAppear：组件出现时触发。
- onDisAppear：组件消失时触发。
- onTouch：监听触摸操作。

通过事件处理，可以让页面不再只是静态展示，而是能够根据用户的操作作出相应的反应。

## 四、条件渲染

在实际开发中，有时候需要根据不同的条件显示不同的内容。

例如，用户登录之后显示个人信息，没有登录时显示登录提示。这种情况下，就可以使用条件渲染。

ArkTS 中可以使用 if...else 来控制组件是否显示。

```typescript
@Entry
@Component
struct Index {
    @State isLogin: boolean = false;

    build() {
        Column() {
            if (this.isLogin) {
                Text("欢迎回来！")
            } else {
                Text("请先登录")
            }

            Button("切换登录状态")
                .onClick(() => {
                    this.isLogin = !this.isLogin;
                })
        }
    }
}
```

这里使用 isLogin 作为判断条件。

当它的值为 true 时，页面显示欢迎信息；当它的值为 false 时，则显示登录提示。

点击按钮后，登录状态就会发生切换，页面也会随之改变。

通过学习这部分内容，我了解到页面中的显示内容并不一定是固定的，可以根据程序中的数据和条件进行动态调整。

## 五、列表渲染

如果页面中需要显示很多条数据，例如商品列表、联系人列表或者新闻列表，就不可能一个一个手动编写 Text 组件。

这时候就可以使用列表渲染。

在 ArkTS 中，可以通过 ForEach 遍历数组，并根据数组中的数据生成对应的组件。

例如：

```typescript
@Entry
@Component
struct Index {
    private names: string[] = [
        "张三",
        "李四",
        "王五",
        "赵六"
    ];

    build() {
        Column() {
            ForEach(this.names, (item: string) => {
                Text(item)
                    .fontSize(20)
                    .margin(10)
            }, (item: string) => item)
        }
    }
}
```

这里定义了一个保存姓名的数组，然后通过 ForEach 遍历数组中的每一个元素，生成对应的 Text 组件。

这样就不需要重复编写相同的代码了。

我觉得这个功能在实际项目中应该会经常用到，特别是需要展示大量数据的页面，使用列表渲染会方便很多。

## 六、自定义组件

随着页面功能越来越多，如果把所有代码都放在一个组件里面，就容易出现代码过长、结构混乱的问题。

因此，可以把一些重复使用的界面单独提取出来，定义成自定义组件。

例如：

```typescript
@Component
struct MyButton {
    build() {
        Button("这是一个自定义按钮")
            .fontSize(18)
            .width(200)
    }
}
```

定义好之后，就可以在其他组件中使用：

```typescript
@Entry
@Component
struct Index {
    build() {
        Column() {
            Text("首页")
                .fontSize(24)

            MyButton()
        }
    }
}
```

这里把按钮单独封装成了 MyButton 组件，在 Index 页面中直接调用即可。

通过这种方式，可以减少重复代码，也能让页面结构更加清晰。

## 七、页面布局的进一步认识

在上一篇中，我简单接触了 Column、Row 和 Stack 这几个布局组件。

继续学习之后，我发现它们在页面开发中有着非常重要的作用。

**1. Column 布局**

Column 主要用于纵向排列组件，适合上下排列的页面。

**2. Row 布局**

Row 主要用于横向排列组件，例如将图标和文字放在同一行。

**3. Stack 布局**

Stack 可以让多个组件在同一个区域内进行层叠排列，适合制作一些需要覆盖效果的界面。

除了这些布局组件之外，还可以通过 padding、margin、justifyContent 和 alignItems 等属性调整组件之间的位置和间距。

例如：

```typescript
@Entry
@Component
struct Index {
    build() {
        Column() {
            Text("鸿蒙应用开发")
                .fontSize(24)

            Button("开始学习")
        }
        .width("100%")
        .height("100%")
        .justifyContent(FlexAlign.Center)
        .alignItems(HorizontalAlign.Center)
    }
}
```

通过组合不同的布局组件和属性，就可以实现各种不同的页面结构。

## 八、学习总结与个人感想

经过这一阶段的学习，我感觉自己开始从单纯了解 ArkTS 语法，逐渐过渡到实际的鸿蒙页面开发了。

上一篇主要学习的是变量、函数和数据类型等基础内容，而这次接触的状态管理、事件处理、条件渲染和列表渲染，都是实际编写应用页面时比较常见的功能。

其中，我觉得 @State 装饰器和 ForEach 比较值得重点掌握。前者可以让数据变化直接反映到页面上，后者则可以减少重复编写组件的工作量。

不过，刚开始学习时也遇到了一些问题。比如有时候不太清楚某个属性应该写在哪个组件后面，还有一些装饰器和布局属性的作用也需要通过实际代码才能慢慢理解。

目前我已经能够尝试编写一些简单的页面，也能实现按钮点击、文字变化和列表显示等基本功能。但如果要独立完成一个比较完整的鸿蒙应用，显然还有不少内容需要继续学习。

接下来，我准备继续跟着教程进行项目练习，尝试把这些知识点组合起来，逐步熟悉鸿蒙应用开发的整个过程。
