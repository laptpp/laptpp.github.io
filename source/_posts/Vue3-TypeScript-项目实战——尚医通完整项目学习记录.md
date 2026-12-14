---
title: Vue3 + TypeScript 项目实战——尚医通完整项目学习记录
comments: true
date: 2026-12-14 20:59:57
categories:
  - 编程
  - 前端
tags:
  - Vue3
  - Typescript
  - 尚医通
---

# Vue3 + TypeScript 项目实战——尚医通完整项目学习记录

## 一、项目介绍

经过一段时间的学习，终于完成了尚硅谷 Vue3 + TypeScript 项目实战课程中的尚医通项目。

尚医通是一个围绕医院预约挂号业务开发的前端项目，主要包括医院信息查询、医院详情展示、预约挂号、用户登录、实名认证、就诊人管理、订单查询等功能。

本项目主要使用 Vue3 和 TypeScript 进行开发，并结合 Vite、Vue Router、Pinia、Axios、Element Plus 等技术完成页面搭建和业务功能实现。

这次项目和之前单独学习 HTML、CSS、JavaScript 有很大的不同。以前更多是学习某个知识点应该怎么使用，而在实际项目中，需要考虑组件之间如何配合、不同页面之间如何跳转，以及前端如何与后端进行数据交互。

下面结合项目中的部分源码，记录一下整个项目的主要开发内容和学习成果。

## 二、项目初始化与入口文件

项目开始阶段，首先使用 Vite 创建 Vue3 + TypeScript 项目，并安装项目所需的依赖。

在 `package.json` 中，可以看到项目使用的主要依赖：

```json
{
  "dependencies": {
    "axios": "^1.22.0",
    "element-plus": "^2.14.9",
    "pinia": "^4.1.0",
    "vue": "^3.5.46",
    "vue-router": "^5.6.1"
  }
}
```

其中，Vue3 是项目的核心开发框架，Vue Router 负责路由管理，Pinia 用于状态管理，Axios 负责网络请求，而 Element Plus 提供了许多现成的 UI 组件。

项目初始化完成后，比较重要的是 `src/main.ts` 文件，它是整个 Vue 应用的入口。

项目中的主要代码如下：

```ts
import { createApp } from 'vue'
import ElementPlus from 'element-plus'
import App from './App.vue'
import router from './router'
import pinia from './store'

const app = createApp(App)

app.use(pinia)
app.use(router)
app.use(ElementPlus)

app.mount('#app')
```

这里首先通过 `createApp(App)` 创建 Vue 应用实例，然后依次注册 Pinia、Vue Router 和 Element Plus，最后通过 `mount('#app')` 将应用挂载到页面中。

此外，项目还全局注册了 Element Plus 的图标组件，并引入了中文语言包和全局样式。

通过这一部分，我对 Vue 项目的启动流程有了更加清晰的认识，也理解了为什么很多功能都需要在 `main.ts` 中进行统一配置。

## 三、组件拆分与项目结构

在完成项目初始化之后，开始对页面进行组件化拆分。

项目中的主要目录结构如下：

```text
src
├── api              # 接口请求及类型定义
├── assets           # 图片等静态资源
├── components       # 公共组件
├── pages            # 各个页面
├── router           # 路由配置
├── store            # Pinia 状态管理
├── types            # TypeScript 类型声明
├── utils            # 工具函数及请求封装
├── App.vue
└── main.ts
```

这种结构将不同用途的代码分别放在对应目录中，避免所有代码都集中在一个文件里。

例如，`components` 中存放 Header、Footer、Login 等公共组件，而 `pages` 则按照首页、医院和用户中心等业务模块组织页面。

在 Vue 单文件组件中，主要使用 `template`、`script setup` 和 `style` 三部分编写页面结构、逻辑和样式。

项目中大量使用了 `<script setup lang="ts">`，这种写法可以让组件代码更加简洁，同时也能直接使用 TypeScript 的类型定义。

## 四、Vue Router 路由配置

项目中有很多不同的页面，例如首页、医院详情、预约挂号和用户中心等，因此需要使用 Vue Router 对页面进行统一管理。

在 `src/router/index.ts` 中，通过 `createRouter` 创建路由实例，并配置不同页面对应的访问路径。

其中，比较有代表性的是医院页面的嵌套路由：

```ts
{
  path: '/hospital',
  component: () => import('@/pages/hospital/index.vue'),
  redirect: '/hospital/register',
  children: [
    {
      path: 'register',
      component: () => import('@/pages/hospital/register/index.vue'),
      children: [
        {
          path: 'step1',
          component: () => import('@/pages/hospital/register/step1/index.vue')
        },
        {
          path: 'step2',
          component: () => import('@/pages/hospital/register/step2/index.vue')
        }
      ]
    },
    {
      path: 'detail',
      component: () => import('@/pages/hospital/detail/index.vue')
    }
  ]
}
```

这里使用了 `children` 配置子路由。例如，预约挂号页面下面又包含 step1 和 step2 两个页面，分别用于选择日期号源和确认挂号信息。

这种嵌套路由能够让多个页面共享外层的布局，不需要每次切换页面都重新编写相同的结构。

另外，项目还使用了路由守卫进行简单的登录状态判断：

```ts
router.beforeEach((to, _from, next) => {
  NProgress.start()

  const token = localStorage.getItem('TOKEN')

  if (to.path.startsWith('/user') && !token) {
    next('/home')
    return
  }

  next()
})
```

这段代码的作用是：在页面跳转之前，先判断目标路径是否属于用户中心。如果用户没有登录，就跳转回首页；如果已经登录，则允许正常访问。

同时，项目还使用 NProgress 实现路由切换时的顶部加载进度条。

通过这部分学习，我对路由跳转、嵌套路由和路由守卫有了比较具体的认识。

## 五、首页开发与医院数据展示

首页是整个项目的主要入口，主要包括 Banner、医院等级、地区筛选、医院搜索和医院列表等区域。

在 `src/pages/home/index.vue` 中，首先定义了几个响应式变量：

```ts
const hospitalArr = ref<Hospital[]>([])
const pageNo = ref(1)
const pageSize = ref(10)
const total = ref(0)
const hostype = ref('')
const districtCode = ref('')
```

这里使用 Vue3 的 `ref` 创建响应式数据。

例如，`hospitalArr` 用来保存医院列表，`pageNo` 表示当前页码，`pageSize` 表示每页显示的数量，而 `hostype` 和 `districtCode` 分别用于保存医院等级和地区筛选条件。

接下来，通过一个函数获取医院数据：

```ts
const getHospitalInfo = async () => {
  const result = await reqHospital(
    pageNo.value,
    pageSize.value,
    hostype.value,
    districtCode.value
  )

  if (result.code === 200) {
    hospitalArr.value = result.data.content
    total.value = result.data.totalElements
  }
}
```

这里使用了 `async` 和 `await` 处理异步请求。请求成功后，将服务器返回的医院列表赋值给 `hospitalArr`，同时更新数据总数。

另外，还使用了 `onMounted` 和 `watch`：

```ts
onMounted(getHospitalInfo)

watch([pageNo, pageSize], getHospitalInfo)
```

`onMounted` 会在组件挂载完成后执行医院数据获取函数，而 `watch` 则用于监听页码和每页数量的变化，在分页参数发生变化时重新获取数据。

首页还通过事件监听的方式处理医院等级和地区筛选：

```ts
const changeLevel = (value: string) => {
  hostype.value = value
  pageNo.value = 1
  getHospitalInfo()
}

const changeRegion = (value: string) => {
  districtCode.value = value
  pageNo.value = 1
  getHospitalInfo()
}
```

当用户选择不同的医院等级或地区时，更新对应的筛选条件，并重新获取医院列表。

这一部分让我对 Vue3 响应式数据、生命周期函数、监听器以及组件之间的事件传递有了更加实际的理解。

## 六、Axios 二次封装与前后端数据交互

首页的数据需要从后端获取，因此项目使用 Axios 进行网络请求。

为了避免每次发送请求都重复配置基础地址和超时时间，在 `src/utils/request.ts` 中对 Axios 进行了二次封装。

主要代码如下：

```ts
import axios from 'axios'

const request = axios.create({
  baseURL: '/api',
  timeout: 5000
})

request.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('TOKEN')

    if (token) {
      config.headers.token = token
    }

    return config
  }
)

request.interceptors.response.use(
  (response) => {
    return response.data
  },
  (error) => {
    console.error('请求失败：', error.message)
    return Promise.reject(error)
  }
)

export default request
```

这里使用 `axios.create()` 创建了一个统一的请求实例。

请求拦截器主要负责在发送请求之前检查本地是否存在 Token。如果用户已经登录，就将 Token 添加到请求头中。

响应拦截器则负责统一处理服务器返回的数据，直接返回 `response.data`，这样后续调用接口时就不需要每次再手动获取响应中的 data 属性。

项目还按照业务模块划分了 API 文件，例如：

- `api/home`：首页医院列表、等级地区数据和医院搜索。
- `api/hospital`：医院详情、预约日期和号源信息。
- `api/order`：订单提交、查询、取消和支付。
- `api/user`：用户登录、实名认证、就诊人管理等。

例如，首页获取医院列表的接口封装在 `src/api/home/index.ts` 中：

```ts
export const reqHospital = (
  page: number,
  limit: number,
  hostype = '',
  districtCode = ''
) =>
  request.get(
    `/hosp/hospital/${page}/${limit}`,
    { params: { hostype, districtCode } }
  )
```

这样页面只需要调用 `reqHospital()`，就可以完成医院列表的查询，而不需要在页面中重复编写请求地址。

此外，项目使用 Vite 配置了 `/api` 代理，将请求转发到本地 Node.js 后端的 3333 端口。

## 七、TypeScript 类型定义

TypeScript 是这次项目中比较重要的学习内容之一。

在项目中，不同接口返回的数据结构并不相同。如果全部使用普通 JavaScript 变量接收数据，很难直观地了解每个字段的含义。

因此，项目在 `api` 目录下为不同业务模块定义了对应的类型。

例如，首页医院信息的类型定义：

```ts
export interface Hospital {
  id: string
  hoscode: string
  hosname: string
  hostype: string
  provinceCode: string
  cityCode: string
  districtCode: string
  address: string
  logoData: string
  intro: string
  route: string
  status: number
  bookingRule: string
}
```

这里通过 `interface` 定义了一个医院对象应该包含哪些字段，以及每个字段对应的数据类型。

有了类型定义之后，在首页中就可以这样声明：

```ts
const hospitalArr = ref<Hospital[]>([])
```

这表示 `hospitalArr` 是一个由 Hospital 类型数据组成的数组。

通过这种方式，编写代码时可以更清楚地知道一个对象有哪些属性，也能减少一些因为字段名称或数据类型错误造成的问题。

除了医院信息，项目还为医院详情、预约排班、订单和用户信息等数据定义了相应的接口类型。

## 八、Pinia 状态管理

在项目中，有些数据需要在多个页面或组件之间共享，例如用户登录状态、医院详情和订单支付信息。

如果完全依靠组件之间传递数据，会让代码变得比较复杂，因此项目使用 Pinia 进行统一管理。

### 1. 用户状态管理

在 `src/store/modules/user.ts` 中，使用 `defineStore` 创建了用户状态仓库。

其中比较重要的部分是：

```ts
const token = ref(localStorage.getItem('TOKEN') || '')

const userInfo = ref<UserInfo | null>(
  JSON.parse(localStorage.getItem('USER') || 'null')
)
```

这里将 Token 和用户信息保存在响应式变量中，同时从 `localStorage` 中读取之前保存的数据。

登录成功后：

```ts
token.value = result.data.token
userInfo.value = result.data

localStorage.setItem('TOKEN', result.data.token)
localStorage.setItem('USER', JSON.stringify(result.data))
```

这样既可以更新 Pinia 中的响应式数据，也可以将登录信息保存到浏览器本地，避免刷新页面后登录状态直接丢失。

### 2. 医院详情状态管理

项目还创建了 `detail` 状态仓库，用于保存当前医院的详情信息。

这样医院详情、预约挂号等子页面就可以共享医院数据，减少重复请求。

### 3. 订单支付状态管理

`order` 状态仓库则主要负责支付弹窗、二维码图片和支付状态查询。

通过将这些数据和相关操作集中管理，页面组件只需要调用对应的方法，就可以完成相应的功能。

通过 Pinia 的使用，我逐渐理解了状态管理的作用，也认识到在较大的项目中，共享数据最好有一个相对统一的管理方式。

## 九、医院详情与预约挂号功能

完成首页之后，项目进一步实现了医院详情和预约挂号相关功能。

在医院详情页面中，用户可以查看医院介绍、地址、交通路线、预约通知和停诊信息等内容。

进入预约挂号页面后，需要先选择医院科室，再选择预约日期和具体号源。

在 `src/pages/hospital/register/step1/index.vue` 中，使用 `computed` 对上午和下午的号源进行分类：

```ts
const morningList = computed(() =>
  scheduleList.value.filter((item) => item.workTime === 0)
)

const afternoonList = computed(() =>
  scheduleList.value.filter((item) => item.workTime === 1)
)
```

这里通过 `filter()` 对号源数组进行筛选。`workTime` 为 0 的归入上午号源，`workTime` 为 1 的归入下午号源。

当用户点击某个日期时：

```ts
const checkDate = (item: BookingScheduleDate) => {
  checked.value = item
  getList()
}
```

程序会更新当前选中的日期，然后重新获取当天的号源信息。

当用户选择具体号源后，则跳转到确认挂号页面：

```ts
const goConfirm = (item: ScheduleItem) => {
  router.push({
    path: '/hospital/register/step2',
    query: { hoscode, depcode, scheduleId: item.id }
  })
}
```

这里通过 `router.push()` 进行页面跳转，并使用 `query` 将医院编号、科室编号和排班编号传递给下一个页面。

在确认挂号页面中，还需要选择就诊人。只有选中了有效的就诊人，确认挂号按钮才允许点击。

最后调用订单模块的接口提交预约信息：

```ts
const result = await reqSubmitOrder(
  scheduleInfo.value.hoscode,
  route.query.scheduleId as string,
  checkedPatient.value.id
)

if (result.code === 200) {
  router.push(`/user/order?id=${result.data}`)
}
```

预约成功后，页面会跳转到对应的订单详情。

通过这一部分，我对路由参数传递、计算属性、异步请求以及多个页面之间的业务流程有了更深入的认识。

## 十、用户中心与就诊人管理

用户中心是项目中另一个比较重要的模块，主要包括实名认证、订单管理、就诊人管理、账号信息和意见反馈等功能。

其中，就诊人管理涉及比较完整的数据操作。

在 `src/pages/user/patient/index.vue` 中，首先定义了就诊人表单：

```ts
interface PatientForm {
  id: string
  name: string
  certificatesType: string
  certificatesNo: string
  sex: number
  birthdate: string
  phone: string
  isMarry: number
  isInsure: number
  address: string[]
  fullAddress: string
}
```

这里通过 TypeScript 的 `interface` 定义表单数据结构，方便统一管理就诊人的基本信息。

项目使用 Element Plus 的表单校验功能，并编写了一些自定义校验方法。

例如，手机号校验：

```ts
const checkPhone = (
  _rule: unknown,
  value: string,
  callback: (e?: Error) => void
) => {
  if (!/^1\d{10}$/.test(value)) {
    callback(new Error('手机号格式不正确'))
  } else {
    callback()
  }
}
```

这里使用正则表达式判断手机号是否符合基本格式，如果不符合要求，就通过 callback 返回错误信息。

就诊人管理还实现了新增、修改和删除功能。

例如，提交表单时，根据当前操作状态决定调用新增接口还是修改接口：

```ts
const result = isEdit.value
  ? await reqUpdatePatient(data)
  : await reqSavePatient(data)
```

如果是编辑状态，就调用修改接口；否则调用新增接口。

删除操作则调用 `reqRemovePatient()`，成功后重新获取就诊人列表。

此外，项目还使用了 `element-china-area-data` 实现省市区选择，并通过 `CodeToText` 和 `TextToCode` 完成地区编码与中文名称之间的转换。

这一部分让我对 Vue 表单处理、数据校验以及常见的增删改查操作有了更加实际的认识。

## 十一、订单管理与支付功能

预约挂号完成后，系统会生成对应订单，用户可以在个人中心查看订单列表和订单详情。

在 `src/pages/user/order/index.vue` 中，使用 `reactive` 定义订单查询条件：

```ts
const searchObj = reactive({
  patientId: '',
  orderStatus: ''
})
```

用户可以根据就诊人和订单状态进行筛选。

获取订单数据时：

```ts
const getOrderList = async () => {
  const result = await reqOrderPageList(
    pageNo.value,
    pageSize,
    searchObj
  )

  if (result.code === 200) {
    orderList.value = result.data.records
    total.value = result.data.total
  }
}
```

这里将当前页码、每页显示数量和查询条件一起传递给接口，获取对应的订单列表。

项目还实现了订单详情查看、取消预约以及支付等功能。

支付部分比较有意思，在 `src/store/modules/order.ts` 中使用了 `qrcode` 库生成二维码：

```ts
imgUrl.value = await QRCode.toDataURL(
  result.data.codeUrl,
  {
    width: 200,
    margin: 1
  }
)
```

这里将后端返回的二维码链接转换成图片数据，供页面展示。

随后使用定时器每隔两秒查询一次支付状态：

```ts
timer = setInterval(async () => {
  const res = await reqQueryPayStatus(orderId)

  if (res.code === 200 && res.data) {
    closeDialog()
    ElMessage.success('支付成功')
    cb()
  }
}, 2000)
```

当查询到支付成功后，就关闭支付窗口、显示提示信息，并执行回调函数更新页面。

需要说明的是，当前源码中的支付流程和微信扫码登录均为本地模拟实现，并没有真正接入微信开放平台或微信支付商户接口。不过，这部分已经实现了二维码展示、状态轮询和前后端交互的基本流程。

## 十二、本地 Node.js 后端

除了 Vue 前端部分，这次项目源码中还包含了一个本地 Node.js 后端，主要位于 `server` 目录下。

其中，`server/index.mjs` 使用 Node.js 原生的 `http` 模块创建服务器，并根据不同的请求路径处理对应业务。

例如，医院列表接口会根据请求中的页码、每页数量、医院等级和地区进行筛选：

```js
const filtered = hospitals.filter(
  (h) =>
    (!hostype || h.hostype === hostype) &&
    (!districtCode || h.districtCode === districtCode)
)

const start = (page - 1) * limit

return send(res, {
  content: filtered.slice(start, start + limit),
  totalElements: filtered.length,
  totalPages: Math.ceil(filtered.length / limit),
  size: limit,
  number: page - 1
})
```

这里首先使用 `filter()` 根据筛选条件过滤医院，再通过 `slice()` 根据页码和每页数量截取对应的数据，最后返回分页结果。

在 Vite 配置中，还设置了前端代理：

```ts
server: {
  proxy: {
    '/api': {
      target: 'http://localhost:3333',
      changeOrigin: true,
      rewrite: (path) => path.replace(/^\/api/, '')
    }
  }
}
```

这样，前端发送到 `/api` 的请求就会被转发到本地后端。

另外，项目还在 Vite 插件中配置了自动启动本地后端的逻辑，因此执行 `npm run dev` 时，就可以同时启动前端开发服务器和本地 API 服务。

通过这一部分，我对前后端分离开发有了更直观的认识，也了解了后端接口是如何接收请求、处理数据并返回结果的。

## 十三、项目完成后的收获与总结

回顾整个尚医通项目的学习过程，我觉得最大的收获是对一个完整前端项目的开发流程有了更加具体的认识。

从最开始使用 Vite 初始化项目，到后来的组件拆分、路由配置、首页开发，再到医院详情、预约挂号、用户中心和订单管理，整个项目涉及的知识点比较多，而且不同模块之间存在一定的联系。

这次项目让我对以下几个方面有了更深入的理解：

1. **Vue3 组件化开发**：能够根据页面功能拆分组件，并通过组件之间的数据传递和事件通信完成页面交互。
2. **响应式数据与生命周期**：通过 `ref`、`reactive`、`computed`、`watch` 和 `onMounted` 等功能处理页面数据。
3. **Vue Router**：能够使用路由配置页面跳转、嵌套路由以及基本的登录鉴权。
4. **TypeScript**：能够通过 `interface` 为医院、用户、订单等数据定义类型。
5. **Pinia**：能够将用户信息、医院详情和订单支付状态放在统一的状态仓库中管理。
6. **Axios**：能够封装网络请求，并通过拦截器统一处理 Token 和服务器响应。
7. **前后端交互**：能够结合本地 Node.js 后端，实现医院查询、预约挂号、就诊人管理和订单操作等功能。

当然，完成项目并不意味着已经完全掌握了其中所有技术。对于 Vue3 的一些进阶用法、TypeScript 类型系统以及复杂业务逻辑，目前还有不少需要继续学习的地方。

实际开发过程中也遇到过不少问题，例如页面数据没有正确显示、接口请求失败、路由跳转不符合预期等。这些问题需要结合浏览器控制台、终端报错和相关源码进行排查，也让我逐渐认识到，实际开发不仅需要会写代码，还需要具备一定的问题分析和调试能力。

总的来说，这次尚医通项目是一次比较完整的前端项目实践。相比之前单独学习语法知识，现在能够更加清楚地理解一个前端项目是如何从零开始搭建，并逐步实现各种业务功能的。

接下来还需要继续巩固 JavaScript、Vue3 和 TypeScript 的基础知识，并尝试通过更多实际项目提升自己的开发能力。
