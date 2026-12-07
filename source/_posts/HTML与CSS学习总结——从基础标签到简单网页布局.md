---
title: HTML与CSS学习总结——从基础标签到简单网页布局
date: 2026-11-30 20:51:43
categories:
  - 编程
  - 前端
tags:
  - HTML
  - CSS
comments: true
---
# HTML与CSS学习总结——从基础标签到网页布局实践

## 一、学习前的认识

在开始学习网页开发之前，我对网页的认识比较简单，认为网页主要由文字、图片、按钮等元素组成。经过一段时间的学习，我逐渐了解到，一个完整的网页不仅需要合理的内容结构，还需要通过样式设计和布局控制来实现良好的视觉效果。

在前端开发中，HTML、CSS 和 JavaScript 是三个非常重要的基础技术：

- **HTML（HyperText Markup Language）**：超文本标记语言，主要负责网页的内容和结构。
- **CSS（Cascading Style Sheets）**：层叠样式表，主要负责网页的颜色、字体、间距和布局。
- **JavaScript**：主要负责网页的交互行为，例如按钮点击、数据处理和动态效果。

可以简单理解为：

- HTML 决定网页有什么内容。
- CSS 决定网页内容如何展示。
- JavaScript 决定网页如何与用户进行交互。

本阶段主要学习了 HTML 常用标签、表格、表单，以及 CSS 选择器、盒模型和 Flex 布局等知识，并通过制作简单的个人介绍页面，将理论知识应用到实际开发中。

---

## 二、HTML基础知识

### 2.1 HTML的基本概念

HTML 是构建网页的基础语言，通过不同的标签定义网页中的文字、图片、链接、表格等内容。

HTML 本身属于标记语言，而不是传统意义上的编程语言。它主要通过标签描述网页的结构，再由浏览器解析并展示。

一个基本的 HTML 页面通常包含以下几个部分：

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>我的第一个网页</title>
</head>
<body>
    <h1>HTML学习</h1>
    <p>这是我的第一个网页。</p>
</body>
</html>
```

各部分的作用：

| 标签或声明 | 作用 |
|---|---|
| `<!DOCTYPE html>` | 声明文档使用 HTML5 标准 |
| `<html>` | HTML 文档的根元素 |
| `<head>` | 存放网页的元信息 |
| `<meta charset="UTF-8">` | 设置字符编码，避免中文乱码 |
| `<meta name="viewport">` | 设置移动设备上的视口 |
| `<title>` | 设置浏览器标签页标题 |
| `<body>` | 存放网页实际显示的内容 |

其中，`head` 中的内容通常不会直接显示在网页主体中，而 `body` 中的内容才是用户主要看到的部分。

### 2.2 常用HTML标签

在学习 HTML 的过程中，接触到了许多常用标签。

**（1）标题标签**

HTML 提供了六级标题标签，从 `h1` 到 `h6`：

```html
<h1>一级标题</h1>
<h2>二级标题</h2>
<h3>三级标题</h3>
<h4>四级标题</h4>
<h5>五级标题</h5>
<h6>六级标题</h6>
```

通常使用 `h1` 表示页面最重要的标题，再通过其他级别的标题组织文章结构。

**（2）段落标签**

使用 `p` 标签定义段落：

```html
<p>HTML用于构建网页结构。</p>
<p>CSS用于控制网页样式。</p>
```

**（3）图片标签**

使用 `img` 标签加载图片：

```html
<img src="images/photo.jpg" alt="个人照片" width="200">
```

常见属性：

- `src`：指定图片路径。
- `alt`：图片无法正常显示时提供替代文本，也有助于无障碍访问。
- `width`：设置图片宽度。
- `height`：设置图片高度。

需要注意，`img` 是空元素，不需要单独编写结束标签。

**（4）超链接标签**

使用 `a` 标签实现页面跳转：

```html
<a href="https://www.baidu.com">访问百度</a>
```

如果希望在新标签页中打开链接，可以使用：

```html
<a href="https://www.baidu.com" target="_blank" rel="noopener noreferrer">
    访问百度
</a>
```

其中，`href` 用于指定目标地址，`target="_blank"` 表示在新标签页打开。

**（5）列表标签**

HTML 中常见的列表分为有序列表和无序列表。

无序列表：

```html
<ul>
    <li>HTML基础</li>
    <li>CSS样式</li>
    <li>网页布局</li>
</ul>
```

有序列表：

```html
<ol>
    <li>学习HTML</li>
    <li>学习CSS</li>
    <li>完成网页实践</li>
</ol>
```

其中：

- `ul` 表示无序列表。
- `ol` 表示有序列表。
- `li` 表示列表中的每一项。

### 2.3 HTML表格

HTML 表格主要用于展示具有行列关系的数据。

常用标签：

| 标签 | 作用 |
|---|---|
| `table` | 定义表格 |
| `tr` | 定义表格中的一行 |
| `th` | 定义表头单元格 |
| `td` | 定义普通数据单元格 |
| `thead` | 定义表头区域 |
| `tbody` | 定义表格主体 |

示例：

```html
<table border="1">
    <thead>
        <tr>
            <th>姓名</th>
            <th>年龄</th>
            <th>专业</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td>张三</td>
            <td>20</td>
            <td>计算机科学</td>
        </tr>
        <tr>
            <td>李四</td>
            <td>21</td>
            <td>软件工程</td>
        </tr>
    </tbody>
</table>
```

表格还可以使用 `colspan` 和 `rowspan` 实现单元格合并：

```html
<td colspan="2">横向合并两个单元格</td>
<td rowspan="2">纵向合并两个单元格</td>
```

实际开发中，表格通常用于展示数据，而不是用于实现整个网页的布局。

### 2.4 HTML表单

表单主要用于收集用户输入的信息，例如登录、注册和搜索等。

常用表单标签包括：

- `form`：定义表单区域。
- `input`：定义输入框。
- `textarea`：定义多行文本输入框。
- `select`：定义下拉选择框。
- `option`：定义下拉选项。
- `button`：定义按钮。
- `label`：定义输入控件对应的说明文字。

示例：

```html
<form action="#" method="post">
    <label for="username">用户名：</label>
    <input type="text" id="username" name="username">

    <br><br>

    <label for="password">密码：</label>
    <input type="password" id="password" name="password">

    <br><br>

    <label for="gender">性别：</label>
    <select id="gender" name="gender">
        <option value="male">男</option>
        <option value="female">女</option>
    </select>

    <br><br>

    <button type="submit">提交</button>
</form>
```

其中，`type` 可以控制输入框的类型，例如：

- `text`：普通文本输入。
- `password`：密码输入。
- `email`：邮箱输入。
- `number`：数字输入。
- `radio`：单选框。
- `checkbox`：复选框。
- `submit`：提交按钮。

通过表单，可以实现网页与用户之间的基本信息交互。

### 2.5 HTML语义化标签

除了常见的 `div` 标签，HTML5 还提供了许多具有明确语义的结构标签。

| 标签 | 作用 |
|---|---|
| `header` | 页面或区域的头部 |
| `nav` | 导航区域 |
| `main` | 页面主要内容 |
| `section` | 页面中的主题区域 |
| `article` | 独立的文章内容 |
| `aside` | 侧边栏或补充内容 |
| `footer` | 页面或区域的底部 |

例如：

```html
<header>
    <h1>我的个人主页</h1>
</header>

<nav>
    <a href="#about">个人介绍</a>
    <a href="#study">学习内容</a>
</nav>

<main>
    <section id="about">
        <h2>个人介绍</h2>
        <p>这里是个人介绍内容。</p>
    </section>

    <section id="study">
        <h2>学习内容</h2>
        <p>这里是学习内容。</p>
    </section>
</main>

<footer>
    <p>版权所有</p>
</footer>
```

使用语义化标签可以让网页结构更加清晰，也有利于搜索引擎理解页面内容和辅助技术识别页面区域。

---

## 三、CSS基础知识

### 3.1 CSS的基本概念

CSS 主要用于控制网页的外观和布局。

通过 CSS，可以设置：

- 文字颜色和字体大小。
- 页面背景颜色。
- 元素的宽度和高度。
- 内边距和外边距。
- 边框和圆角。
- 元素排列方式。
- 不同屏幕尺寸下的页面显示效果。

CSS 的基本语法如下：

```css
选择器 {
    属性: 属性值;
}
```

例如：

```css
p {
    color: blue;
    font-size: 16px;
}
```

这段代码表示将所有 `p` 标签中的文字颜色设置为蓝色，字体大小设置为 16px。

### 3.2 CSS的三种引入方式

CSS 常见的引入方式有三种。

**（1）行内样式**

直接在 HTML 标签中通过 `style` 属性设置样式：

```html
<p style="color: red; font-size: 20px;">
    这是一段红色文字
</p>
```

这种方式简单直接，但不利于统一管理样式。

**（2）内部样式表**

在 HTML 文件的 `head` 标签中使用 `style` 标签：

```html
<head>
    <style>
        p {
            color: blue;
            font-size: 18px;
        }
    </style>
</head>
```

这种方式适合样式较少的简单页面。

**（3）外部样式表**

将 CSS 单独写入 `.css` 文件，再通过 `link` 标签引入：

HTML 文件：

```html
<head>
    <link rel="stylesheet" href="style.css">
</head>
```

CSS 文件：

```css
p {
    color: green;
    font-size: 16px;
}
```

相比前两种方式，外部样式表更加方便管理，可以让 HTML 结构和 CSS 样式分离，也是实际项目中比较常见的方式。

### 3.3 CSS常用选择器

选择器用于指定需要设置样式的 HTML 元素。

**（1）标签选择器**

通过 HTML 标签名称选择元素：

```css
p {
    color: blue;
}
```

表示所有段落文字都使用蓝色。

**（2）类选择器**

通过元素的 `class` 属性选择元素，使用 `.` 表示：

```html
<div class="box">这是一个盒子</div>
```

```css
.box {
    background-color: lightblue;
}
```

类选择器可以被多个元素重复使用。

**（3）ID选择器**

通过元素的 `id` 属性选择元素，使用 `#` 表示：

```html
<h1 id="title">网页标题</h1>
```

```css
#title {
    color: red;
}
```

通常一个页面中同一个 ID 应保持唯一。

**（4）后代选择器**

选择某个元素内部的指定元素：

```css
.box p {
    font-size: 18px;
}
```

表示选择 `.box` 元素内部的所有 `p` 元素。

### 3.4 CSS选择器优先级

在实际编写 CSS 时，有时会出现多个样式同时作用于一个元素的情况，这时就涉及 CSS 的层叠规则和优先级。

常见选择器的优先级可以简单理解为：

```text
!important（特殊规则）
行内样式
ID选择器
类、属性、伪类选择器
标签、伪元素选择器
```

例如：

```css
p {
    color: blue;
}

.text {
    color: green;
}

#content {
    color: red;
}
```

```html
<p class="text" id="content">CSS优先级测试</p>
```

在没有其他特殊规则干扰的情况下，最终文字颜色为红色，因为 ID 选择器的优先级高于类选择器和标签选择器。

需要注意，CSS 优先级并不是简单地看哪条规则写在后面，还需要考虑选择器的权重、来源、重要性以及层叠顺序。

---

## 四、CSS盒模型与页面布局

### 4.1 CSS盒模型

盒模型是 CSS 中非常重要的基础知识。

在 CSS 中，每个 HTML 元素都可以看作一个矩形盒子。一个完整的盒模型主要包括四个部分：

1. Content：内容区域。
2. Padding：内边距。
3. Border：边框。
4. Margin：外边距。

可以简单理解为：

- Content：元素实际显示的内容。
- Padding：内容与边框之间的距离。
- Border：元素的边框。
- Margin：元素与其他元素之间的外部距离。

例如：

```css
.box {
    width: 300px;
    padding: 20px;
    border: 2px solid black;
    margin: 30px;
}
```

在默认的 `content-box` 盒模型下，元素实际内容宽度为 300px，但元素本身占用的宽度为：

```text
实际宽度 = 内容宽度 + 左右内边距 + 左右边框

         = 300 + 20 × 2 + 2 × 2

         = 344px
```

可以发现，设置元素宽度时，并不一定等于最终占用的宽度。

### 4.2 box-sizing属性

为了让元素尺寸更加容易控制，可以使用：

```css
* {
    box-sizing: border-box;
}
```

`box-sizing` 常见的两种取值：

| 属性值 | 说明 |
|---|---|
| `content-box` | width 和 height 只包含内容区域 |
| `border-box` | width 和 height 包含内容、内边距和边框 |

使用 `border-box` 后，上面示例中的元素总宽度就是 300px，内容区域会自动扣除内边距和边框。

在实际开发中，通常会使用以下全局设置：

```css
*,
*::before,
*::after {
    box-sizing: border-box;
}
```

这样可以减少尺寸计算带来的问题。

### 4.3 Margin和Padding的区别

这两个属性在初学阶段比较容易混淆。

**Padding：内边距**

控制内容与元素边框之间的距离。

```css
.box {
    padding: 20px;
}
```

**Margin：外边距**

控制元素与其他元素之间的距离。

```css
.box {
    margin: 20px;
}
```

简单来说：

- 想让元素内部的内容距离边框更远，使用 `padding`。
- 想让两个元素之间距离更远，使用 `margin`。

### 4.4 Flex弹性布局

Flex 是 CSS 中非常常用的一种布局方式，可以方便地控制元素的排列、对齐和空间分配。

首先，需要在父容器中设置：

```css
.container {
    display: flex;
}
```

这样，该容器就成为 Flex 容器，其直接子元素会成为 Flex 项目。

常用属性：

| 属性 | 作用 |
|---|---|
| `display: flex` | 开启弹性布局 |
| `flex-direction` | 设置主轴方向 |
| `justify-content` | 控制主轴方向上的对齐方式 |
| `align-items` | 控制交叉轴方向上的对齐方式 |
| `flex-wrap` | 控制元素是否换行 |
| `gap` | 设置子元素之间的间距 |

例如：

```css
.container {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 20px;
}
```

其中：

- `justify-content: center`：让子元素沿主轴居中。
- `align-items: center`：让子元素沿交叉轴居中。
- `gap: 20px`：设置子元素之间的间距。

如果希望元素纵向排列，可以设置：

```css
.container {
    display: flex;
    flex-direction: column;
}
```

Flex 布局相比传统的浮动布局更加直观，能够有效减少手动调整元素位置的工作量。

---

## 五、简单网页实践——个人介绍页面

为了巩固前面学习的 HTML 和 CSS 知识，我尝试制作了一个简单的个人介绍页面。

通过这个案例，将 HTML 的结构标签、CSS 选择器、盒模型以及 Flex 布局结合起来，完成一个简单的网页。

### 5.1 页面结构

首先，使用 HTML 搭建网页的基本结构。

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>我的个人主页</title>
    <link rel="stylesheet" href="style.css">
</head>

<body>
    <div class="container">

        <header class="header">
            <h1>我的个人主页</h1>
            <p>欢迎来到我的个人介绍页面</p>
        </header>

        <main>
            <section class="card">
                <h2>个人介绍</h2>
                <p>
                    目前正在学习HTML和CSS，
                    希望能够掌握网页开发的基础知识。
                </p>
            </section>

            <section class="card">
                <h2>学习内容</h2>
                <ul>
                    <li>HTML基础知识</li>
                    <li>CSS选择器</li>
                    <li>CSS盒模型</li>
                    <li>Flex弹性布局</li>
                </ul>
            </section>

            <section class="card">
                <h2>学习目标</h2>
                <p>
                    通过不断练习，提高自己的网页开发能力，
                    为后续学习JavaScript打下基础。
                </p>
            </section>
        </main>

        <footer class="footer">
            <p>我的个人主页 | HTML & CSS学习实践</p>
        </footer>

    </div>
</body>
</html>
```

### 5.2 CSS样式设计

接下来，通过 CSS 设置页面的整体样式。

```css
/* 全局盒模型设置 */
*,
*::before,
*::after {
    box-sizing: border-box;
}

/* 页面基础样式 */
body {
    margin: 0;
    padding: 20px;
    background-color: #f2f2f2;
    font-family: Arial, "Microsoft YaHei", sans-serif;
    color: #333;
}

/* 页面主容器 */
.container {
    width: 80%;
    max-width: 900px;
    margin: 30px auto;
}

/* 页面头部 */
.header {
    text-align: center;
    margin-bottom: 30px;
}

.header h1 {
    color: #333;
    font-size: 30px;
}

.header p {
    color: #666;
}

/* 内容卡片 */
.card {
    background-color: white;
    padding: 25px;
    margin-bottom: 20px;
    border-radius: 10px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

/* 卡片标题 */
.card h2 {
    color: #409eff;
    margin-top: 0;
}

/* 列表样式 */
.card ul {
    padding-left: 25px;
}

.card li {
    margin-bottom: 10px;
}

/* 页面底部 */
.footer {
    text-align: center;
    color: #999;
    font-size: 14px;
    padding: 20px;
}

/* 移动端适配 */
@media screen and (max-width: 768px) {
    body {
        padding: 10px;
    }

    .container {
        width: 100%;
        margin: 10px auto;
    }

    .header h1 {
        font-size: 24px;
    }

    .card {
        padding: 18px;
    }
}
```

### 5.3 项目代码分析

通过这个简单的个人主页，可以进一步理解 HTML 和 CSS 之间的配合关系。

**第一，HTML负责搭建页面结构。**

通过 `header`、`main`、`section` 和 `footer` 等标签，将网页划分为不同区域，使整体结构更加清晰。

**第二，CSS负责控制页面样式。**

通过设置背景颜色、字体、间距、圆角和阴影等属性，让页面更加美观。

**第三，使用盒模型控制元素尺寸。**

通过 `padding` 和 `margin` 调整元素内部和外部的间距，使不同区域之间保持合理的距离。

**第四，使用媒体查询适配不同屏幕。**

通过：

```css
@media screen and (max-width: 768px) {
    /* 移动端样式 */
}
```

可以在屏幕宽度较小时调整页面布局，提高移动设备上的浏览体验。

### 5.4 实践中遇到的问题

在编写页面的过程中，也遇到了一些问题。

**问题一：图片无法正常显示**

最开始使用图片标签时，有时会出现图片无法加载的情况。

经过检查发现，主要原因是图片路径填写错误。

例如：

```html
<img src="images/photo.jpg" alt="个人照片">
```

需要确认图片确实位于项目目录下的 `images` 文件夹中。

**问题二：Margin和Padding容易混淆**

在调整页面元素之间的距离时，最开始经常不知道应该使用哪一个属性。

后来逐渐理解：

- Padding 主要控制元素内部的空间。
- Margin 主要控制元素外部的空间。

**问题三：页面宽度不适合不同设备**

最初只考虑了电脑浏览器的显示效果，在窗口缩小时，页面布局会显得不太协调。

后来通过设置 `max-width`、百分比宽度以及媒体查询，让页面能够更好地适应不同屏幕。

**问题四：CSS样式没有按照预期生效**

遇到这种情况时，需要检查：

1. CSS 选择器是否正确。
2. CSS 文件是否正确引入。
3. 属性名称和属性值是否填写正确。
4. 是否存在其他优先级更高的样式。
5. 浏览器是否加载了最新的 CSS 文件。

通过不断检查和修改代码，我对 CSS 的实际工作方式有了更深入的理解。

---

## 六、学习心得与收获

通过这一阶段的学习，我对 HTML 和 CSS 的认识不再停留于简单的标签使用，而是开始理解网页结构与页面样式之间的关系。

首先，HTML 的标签虽然比较多，但常用的标签并不难掌握。只要理解不同标签的作用，就可以搭建出比较完整的网页结构。

其次，CSS 的学习让我认识到网页布局并不是简单地调整文字和颜色，而是需要理解元素之间的关系。例如，盒模型决定了元素的尺寸和间距，Flex 布局则可以帮助我们更方便地控制元素的排列方式。

另外，通过实际编写个人介绍页面，我发现理论知识和实际操作之间还是存在一定差距。有时能够看懂别人的代码，但自己编写时仍然需要不断尝试和调整。

尤其是 CSS 选择器、元素间距以及页面布局等内容，还需要通过更多练习来熟悉。

这次实践也让我认识到，遇到问题时不能只依赖记忆，还需要学会使用浏览器开发者工具检查元素样式、定位问题，并通过修改代码验证自己的想法。

---

## 七、总结与后续学习计划

本次学习主要掌握了 HTML 和 CSS 的基础知识。

HTML 部分包括：

- HTML 文档基本结构。
- 标题、段落、图片和超链接标签。
- 有序列表和无序列表。
- 表格与表单。
- HTML5 语义化标签。

CSS 部分包括：

- CSS 三种引入方式。
- 标签选择器、类选择器和 ID 选择器。
- CSS 选择器优先级。
- CSS 盒模型。
- Margin 和 Padding 的区别。
- Flex 弹性布局。
- 媒体查询与基础响应式布局。

通过个人介绍页面的实践，我进一步理解了 HTML 与 CSS 的配合方式，也锻炼了自己编写和调试代码的能力。

当然，目前所学的内容仍然属于前端开发的基础阶段，距离独立完成较为复杂的网页还有一定差距。

后续计划继续学习以下内容：

1. **深入学习CSS**：掌握定位、浮动、Grid布局、动画和过渡效果。
2. **学习JavaScript**：掌握变量、函数、数组、对象、DOM操作和事件处理。
3. **加强项目实践**：尝试制作个人博客、登录注册页面和简单的展示网站。
4. **学习开发工具**：熟悉 VS Code、浏览器开发者工具以及 Git 的基本使用。

我认为学习前端开发最重要的还是不断实践。只有真正动手编写代码，遇到问题并解决问题，才能逐渐将学到的知识转化为自己的能力。

**本阶段的学习让我迈出了前端开发的第一步，后续还需要通过持续学习和项目实践，不断提升自己的开发能力。**

---
