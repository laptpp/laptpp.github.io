---
title: ArkTS 入门学习记录（三）——页面跳转与数据交互
comments: true
date: 2026-12-24 21:41:26
categories:
  - 编程
  - 前端
  - 鸿蒙开发
tags:
  - ArkTS
---

# ArkTS 入门学习记录（三）——页面跳转与数据交互

在前两篇学习记录中，我主要学习了 ArkTS 的基础语法，以及如何使用各种 UI 组件搭建页面、实现简单的交互功能。

随着学习的继续，我发现一个真正的鸿蒙应用不可能只有一个页面。比如常见的登录页面、首页、个人中心和设置页面，它们之间需要能够相互跳转，有时候还需要传递数据。

因此，这一阶段开始接触一些更加接近实际项目开发的知识，包括页面路由、数据传递、输入框、状态共享和弹窗等内容。

## 一、页面路由与跳转

在之前的练习中，所有代码基本都写在一个页面里面。但是实际开发时，通常需要将不同功能放在不同页面中。

例如，一个简单的应用可能包含首页和个人信息页面，用户点击按钮后，就可以从首页进入个人信息页面。

鸿蒙中可以使用路由相关的功能来实现页面跳转。

首先，需要准备好对应的页面文件。例如，在 pages 目录下创建一个 Second 页面。

```typescript
// Second.ets

@Entry
@Component
struct Second {
    build() {
        Column() {
            Text("这是第二个页面")
                .fontSize(24)
        }
    }
}
```

然后在首页中使用路由跳转：

```typescript
import { router } from '@kit.ArkUI';

@Entry
@Component
struct Index {
    build() {
        Column() {
            Text("这是首页")
                .fontSize(24)

            Button("进入第二个页面")
                .onClick(() => {
                    router.pushUrl({
                        url: 'pages/Second'
                    });
                })
        }
    }
}
```

这里使用了 router.pushUrl() 方法，当用户点击按钮时，就会跳转到指定页面。

除了页面跳转之外，还可以使用其他路由方法：

- pushUrl()：跳转到新的页面。
- back()：返回上一个页面。
- replaceUrl()：使用新页面替换当前页面。

通过这些方法，就可以实现比较基本的页面切换。

## 二、页面之间的数据传递

有时候，页面之间不仅需要进行跳转，还需要传递一些数据。

例如，用户在首页点击某个商品，希望进入商品详情页面，并且在详情页面中显示刚才点击的商品名称。

这时候就需要使用页面参数传递。

在跳转页面时，可以通过 params 属性传递数据：

```typescript
import { router } from '@kit.ArkUI';

@Entry
@Component
struct Index {
    build() {
        Column() {
            Button("查看商品")
                .onClick(() => {
                    router.pushUrl({
                        url: 'pages/Second',
                        params: {
                            name: "鸿蒙开发入门教程",
                            price: 29
                        }
                    });
                })
        }
    }
}
```

在第二个页面中，可以通过 router.getParams() 获取传递过来的参数。

```typescript
import { router } from '@kit.ArkUI';

@Entry
@Component
struct Second {
    private params: Record<string, Object> =
        router.getParams() as Record<string, Object>;

    build() {
        Column() {
            Text("商品名称：" + this.params.name)
            Text("商品价格：" + this.params.price)
        }
    }
}
```

这样就可以在不同页面之间传递简单的数据了。

通过这部分学习，我了解到页面跳转并不只是简单地切换界面，还可以将当前页面的数据传递给下一个页面。不过，在实际项目中，还需要注意参数类型和数据是否存在的问题。

## 三、输入框组件 TextInput

在实际应用中，经常需要用户输入一些内容，例如账号、密码、搜索关键词等。

鸿蒙中可以使用 TextInput 组件来实现文本输入功能。

例如：

```typescript
@Entry
@Component
struct Index {
    @State username: string = "";

    build() {
        Column() {
            Text("请输入用户名")

            TextInput({
                placeholder: "请输入用户名"
            })
                .onChange((value: string) => {
                    this.username = value;
                })

            Text("当前输入：" + this.username)
        }
        .padding(20)
    }
}
```

这里使用了 TextInput 创建输入框，并通过 placeholder 设置提示文字。

其中，onChange() 用来监听输入内容的变化。当用户输入文字时，会将最新内容保存到 username 变量中。

除了普通文本输入之外，TextInput 还可以设置输入类型、最大长度和样式等属性。

例如，在密码输入场景中，可以通过设置 password 属性来隐藏输入内容。

通过这个组件，可以实现比较常见的用户输入功能。

## 四、表单与简单登录页面

了解了输入框之后，就可以尝试将之前学习的知识组合起来，制作一个简单的登录页面。

例如，使用两个 TextInput 分别接收账号和密码，再通过按钮判断用户是否填写了内容。

```typescript
@Entry
@Component
struct Index {
    @State username: string = "";
    @State password: string = "";

    build() {
        Column({ space: 15 }) {
            Text("用户登录")
                .fontSize(28)
                .fontWeight(FontWeight.Bold)

            TextInput({
                placeholder: "请输入账号"
            })
                .onChange((value: string) => {
                    this.username = value;
                })

            TextInput({
                placeholder: "请输入密码"
            })
                .type(InputType.Password)
                .onChange((value: string) => {
                    this.password = value;
                })

            Button("登录")
                .onClick(() => {
                    if (this.username.length > 0 &&
                        this.password.length > 0) {
                        console.info("输入信息完整");
                    } else {
                        console.info("请填写账号和密码");
                    }
                })
        }
        .width("100%")
        .padding(20)
    }
}
```

这个例子还没有连接真正的服务器，只是完成了简单的输入和判断。

不过，通过这个练习，我对多个组件之间如何配合使用有了更直观的认识。

## 五、组件之间的状态共享

之前学习过 @State 装饰器，知道它可以用来保存页面中的状态数据。

但是，如果一个页面中包含多个自定义组件，子组件也需要使用或者修改父组件中的数据，该怎么办呢？

这就涉及到了组件之间的状态共享。

在 ArkTS 中，可以使用 @Prop 和 @Link 等装饰器来处理不同组件之间的数据关系。

**1. 使用 @Prop**

@Prop 可以让子组件接收父组件传递过来的数据。子组件可以使用这个数据，但修改它不会直接同步回父组件。

例如：

```typescript
@Component
struct Child {
    @Prop message: string = "";

    build() {
        Text(this.message)
    }
}
```

父组件可以这样使用：

```typescript
@Entry
@Component
struct Index {
    @State message: string = "你好，鸿蒙";

    build() {
        Column() {
            Child({
                message: this.message
            })
        }
    }
}
```

这样子组件就可以显示父组件传递过来的文字。

**2. 使用 @Link**

如果希望子组件修改数据后，父组件中的数据也跟着变化，就可以使用 @Link。

例如：

```typescript
@Component
struct Child {
    @Link count: number;

    build() {
        Button("增加数字")
            .onClick(() => {
                this.count++;
            })
    }
}
```

父组件：

```typescript
@Entry
@Component
struct Index {
    @State count: number = 0;

    build() {
        Column() {
            Text("当前数字：" + this.count)

            Child({
                count: $count
            })
        }
    }
}
```

这里的 `$count` 是一个比较重要的写法，它表示将状态变量以双向绑定的方式传递给子组件。

点击子组件中的按钮后，count 的值就会发生变化，父组件中的文字也会自动更新。

通过这部分学习，我开始理解为什么实际项目中需要把页面拆分成多个组件，以及不同组件之间如何共享数据。

## 六、弹窗和提示信息

在实际应用中，有时候需要在用户操作之后给出提示。

例如，删除数据之前询问用户是否确定，或者在操作完成后显示一条提示信息。

鸿蒙中可以使用 AlertDialog 来创建简单的弹窗。

例如：

```typescript
@Entry
@Component
struct Index {
    build() {
        Column() {
            Button("显示提示")
                .onClick(() => {
                    AlertDialog.show({
                        title: "操作提示",
                        message: "这是一个简单的弹窗",
                        confirm: {
                            value: "确定",
                            action: () => {
                                console.info("点击了确定");
                            }
                        }
                    });
                })
        }
    }
}
```

这里通过 AlertDialog.show() 显示弹窗，并设置标题、提示内容以及确定按钮。

除了弹窗之外，还可以使用 promptAction.showToast() 显示短暂的提示信息。

例如：

```typescript
import { promptAction } from '@kit.ArkUI';

@Entry
@Component
struct Index {
    build() {
        Column() {
            Button("显示提示")
                .onClick(() => {
                    promptAction.showToast({
                        message: "操作成功"
                    });
                })
        }
    }
}
```

这种提示方式不需要用户额外点击确定，过一段时间就会自动消失，在实际应用中也比较常见。

## 七、列表组件与用户交互

上一篇已经学习过 ForEach，可以通过遍历数组来生成多个组件。

这次进一步了解了 List 和 ListItem，它们主要用于创建可以滚动的列表。

例如：

```typescript
@Entry
@Component
struct Index {
    private names: string[] = [
        "首页",
        "个人中心",
        "消息通知",
        "系统设置",
        "关于我们"
    ];

    build() {
        Column() {
            List() {
                ForEach(this.names, (item: string) => {
                    ListItem() {
                        Text(item)
                            .fontSize(20)
                            .padding(15)
                    }
                }, (item: string) => item)
            }
            .width("100%")
            .height("100%")
        }
    }
}
```

这里通过 List 创建列表容器，再使用 ListItem 放置每一项内容。

与普通的 Column 相比，List 更适合显示数量较多的数据，而且可以支持上下滚动。

在实际开发中，联系人列表、商品列表和消息列表等功能都可以使用类似的方式实现。

## 八、学习总结与个人感想

经过第三阶段的学习，我感觉自己对 ArkTS 的认识又深入了一些。

前两篇主要学习的是基础语法、UI 组件和简单的页面交互，而这次接触的内容已经开始涉及多个页面之间的配合。例如页面路由可以实现不同页面之间的跳转，路由参数可以传递数据，@Prop 和 @Link 则可以解决不同组件之间的数据共享问题。

其中，我觉得页面路由和状态共享是比较值得重点理解的内容。刚开始接触时，可能只是记住了几个方法和装饰器的用法，但真正放到一个完整项目中，就会发现它们之间的关系并没有那么简单。

另外，通过尝试编写简单的登录页面，我也发现实际开发并不是单独使用某一个知识点，而是需要把输入框、状态变量、按钮事件和条件判断等内容结合起来。

目前我还只是能够完成一些比较基础的页面和交互功能，对于更加复杂的数据管理和项目结构还不太熟悉。不过，相比刚开始接触 ArkTS 时只能看懂一些简单的代码，现在已经能够尝试自己编写一些小功能了。

接下来还需要继续学习数据存储、网络请求和异步编程等内容，希望能够逐渐把这些零散的知识点组合起来，最终完成一个相对完整的鸿蒙应用。
