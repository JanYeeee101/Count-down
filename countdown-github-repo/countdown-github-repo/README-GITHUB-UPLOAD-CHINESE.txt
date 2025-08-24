
# README - 将项目上传到 GitHub 并自动生成 Windows 可执行安装包（零命令）

这是为你准备好的完整仓库内容（Electron 应用 + GitHub Actions 工作流），只需在 GitHub 网页上上传并触发构建，就能自动得到 Windows 可运行的安装包或便携版 `.exe`。

## 一步步操作（非常简单）

1. **创建 GitHub 账户**（如果你还没有）。访问 https://github.com 并注册。

2. **在 GitHub 上新建仓库**（网页操作）
   - 打开 https://github.com/new
   - 仓库名：例如 `countdown-overlay`（可以复用）
   - 选择 Public（公开）或 Private（私有）都可以
   - 点击 **Create repository**（创建仓库）

3. **上传仓库文件（在网页上）**
   - 在新仓库页面，点击 **Add file → Upload files**。
   - 把本压缩包解压后的所有文件（包括 `.github` 文件夹）拖进网页的上传区域。
   - 下拉到页面底部，填写 Commit message（默认即可），点击 **Commit changes**。

4. **触发构建**（自动）
   - 上传完成后，GitHub Actions 会自动开始运行（构建任务）。
   - 打开仓库页面上方的 **Actions** 选项卡，可以看到 workflow 在跑。点击进入可以查看实时日志。

5. **下载构建产物（Windows 安装包 / 可执行）**
   - 构建完成后，进入对应的 Action 运行详情页面，下拉到 **Artifacts** 或者在 summary 中找到上传的 `windows-build-artifacts`，点击下载。
   - 下载后你会得到 `dist/` 目录下的可执行文件或压缩包，双击运行即可（如 `Countdown Overlay 1.0.0 x64.exe`）。

## 说明 / 常见问题
- 如果你希望构建产物自动附到 GitHub Releases，请在 workflow 中添加 `softprops/action-gh-release` 或 electron-builder 的 publish 配置；需要设置 `GITHUB_TOKEN` 或 `GH_TOKEN`（我可以另外帮你配置）。
- 构建过程由 GitHub 提供运行环境完成，你的电脑无需安装 Node.js / Electron / 打包工具（完全在云端运行）。
- 如果 Action 报错，贴出日志截图给我，我可以帮你分析并修改 workflow。

如果你准备好了，我会把完整仓库压缩包放在下面，你只需下载并上传到 GitHub（网页操作）。我也会把工作流文件 `build.yml` 的内容单独贴在聊天中，方便你直接复制/查看。
