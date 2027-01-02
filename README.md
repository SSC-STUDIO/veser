# Veser 6.3 Astra 下载页

Veser 6.3 Astra 的公开下载页面与安装包镜像。

- PinMe 主站：<https://veser.pinme.dev/>（域名 `veser` 已绑定，永久有效）
- PinMe 直链：<https://veser.pinme.dev/Veser-setup.exe>
- GitHub Pages 备用：<https://ssc-studio.github.io/veser/>
- 国内镜像：<https://39.103.57.85:8443/veser-download/>
- 安装包：`Veser-setup.exe`（86,564,410 字节，约 86.6 MB，2027-01-02 构建）
- SHA-256：`33b882846b95d5aae8f6ccd1e3ffdfdbe9277ee3934baaf9cccf87271ea6b742`

> PinMe 上传命令（需先 `pinme login`）：`pinme upload <目录> --domain veser`；更新后重新执行即可把 `veser` 子域名指向新内容。
> 注意：PinMe 网关对文件路径做长期缓存；若后续用同名文件替换安装包，页面中的下载链接需加 `?v=日期` 之类的版本参数避免命中旧缓存。

## 目录结构

```
.
├── index.html                     下载页
├── styles.css                     页面样式（明/暗主题、响应式）
├── app.js                         复制校验值、滚动动画、下载提示
├── assets/                        Logo、字体、社交分享图
├── Veser-setup.exe                 Windows x64 安装包
├── SHA256SUMS.txt                 安装包校验值
└── .nojekyll                      GitHub Pages 原样发布
```

## 本地预览

```bash
python3 -m http.server 4173
# 打开 http://127.0.0.1:4173/
```

## 更新版本

1. 替换 `Veser-setup.exe`（如文件名有变化，同步更新 `index.html` 中的下载链接、大小与文件名）。
2. 重新生成校验值并更新页面中的 SHA-256：

   ```bash
   sha256sum Veser-setup.exe | tee SHA256SUMS.txt
   ```

3. 提交并推送到 GitHub，`main` 分支会自动发布到 GitHub Pages。
