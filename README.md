## 安装

1. 安装node
   https://nodejs.cn/download/#google_vignette

   版本号：v22.19.0

2. 安装yarn

```
// -g为全局安装
npm install yarn -g
```

3. 安装依赖

```
yarn install
```

## 启动

1. 启动开发服务器

```
yarn dev
```

2. 打开浏览器访问：

```
http://localhost:5173
```

## 编译与部署

1. 编译项目

进入项目目录

```
yarn build
```

- 打包后文件在 `dist/` 目录，可部署到静态服务器。

## 常见问题与解决方法

- 依赖安装失败：请检查 Node.js 和 yarn 是否安装，或尝试删除 `node_modules` 目录后重新安装。
- 端口被占用：修改 `vite.config.ts` 中的端口配置，或关闭占用端口的程序。
- 编译报错：请根据终端提示检查代码或依赖版本。
