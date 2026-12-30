# EBC 官网本地复刻

以 [EBC 英文官网](https://www.ebc.com/) 为参考，复刻首页及其直接链接到的 57 个英文公开页面。包含产品、账户说明、交易平台、资讯、公司、合作伙伴和活动页面。页面的 HTML、CSS、JavaScript、图片及字体保存在本地，可直接修改。

## 启动

安装 Node.js 18 或更新版本。在解压后的 ebc-site 目录打开 PowerShell，运行以下命令。

~~~powershell
node .\serve.mjs
~~~

浏览器打开 [http://127.0.0.1:4186/](http://127.0.0.1:4186/)。预览服务仅监听本机。若端口已占用，可先运行 $env:EBC_PREVIEW_PORT = '4190' 再启动。

## 文件

- site/index.html 是首页。目录内的 index.html 是其他公开页面。
- site/ebc-static、site/static、site/upload 和 site/vendor-assets 保存样式、脚本、素材与字体。
- site/preview/site.css 和 site/preview/site.js 储存本地预览的适配。
- site/preview/routes.json 记录所有本地路径，以及原 /MT4/ 跳转。
- 验收报告.md 记录对照环境、验证结果和已知差异。

## 数据和外部功能

行情标签使用采集时的公开报价快照。轮播的视频背景显示原站封面，访谈弹层可跳转到 EBC 官网观看。注册、登录、其他语种和未收录的文章链接指向官网。实时行情、聊天、在线表单提交和第三方交易组件属于外部服务，本地版保留可展示的界面。

