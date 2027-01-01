# Veser 6.3 Astra 下载页

Veser 6.3 Astra 的公开下载页面与安装包镜像。

- PinMe 主站：<https://veser.pinme.dev/>（域名 `veser` 已绑定，永久有效）
- PinMe 直链：<https://veser.pinme.dev/Veser-6.3-Astra-setup.exe>
- GitHub Pages 备用：<https://ssc-studio.github.io/veser/>
- 国内镜像：<https://39.103.57.85:8443/veser-download/>
- 安装包：`Veser-6.3-Astra-setup.exe`（86,576,848 字节，约 86.6 MB）
- SHA-256：`b4715c8645f3eb587facb64178b6d615084514d62447c88b880706cc9b178db9`

> PinMe 上传命令（需先 `pinme login`）：`pinme upload <目录> --domain veser`；本次上传约耗时 63 秒，钱包扣费 $0.31。

## 目录结构

```
.
├── index.html                     下载页
├── styles.css                     页面样式（明/暗主题、响应式）
├── app.js                         复制校验值、滚动动画、下载提示
├── assets/                        Logo、字体、社交分享图
├── Veser-6.3-Astra-setup.exe      Windows x64 安装包
├── SHA256SUMS.txt                 安装包校验值
└── .nojekyll                      GitHub Pages 原样发布
```

## 本地预览

```bash
python3 -m http.server 4173
# 打开 http://127.0.0.1:4173/
```

## 更新版本

1. 替换 `Veser-6.3-Astra-setup.exe`（如文件名有变化，同步更新 `index.html` 中的下载链接、大小与文件名）。
2. 重新生成校验值并更新页面中的 SHA-256：

   ```bash
   sha256sum Veser-6.3-Astra-setup.exe | tee SHA256SUMS.txt
   ```

3. 提交并推送到 GitHub，`main` 分支会自动发布到 GitHub Pages。
