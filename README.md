# 唱准训练器 · Pitch Hold

[Hugging Face · Live practice](https://huggingface.co/spaces/shengtenghou4/pitch-hold)

[在线试用 / Try it](https://shengtenghou4-star.github.io/pitch-hold/) · [离线下载 / Download](https://github.com/shengtenghou4-star/pitch-hold/releases/download/v1.0.0-rc.2/pitch-hold.html) · [反馈 / Issues](https://github.com/shengtenghou4-star/pitch-hold/issues)

**一个音，你能唱稳两秒吗？**

选择舒适的目标音，看实时音分偏差。在 ±25 音分内保持两秒即通过。浏览器本机测音，不留录音。

Hold a note within 25 cents for two seconds. See your pitch live with no recording or upload.

![唱准训练器 · Pitch Hold 界面](preview.png)

## 从第一步开始

先选舒适的目标音，再主动开启麦克风。中心区域代表目标上下 25 音分，稳定保持两秒即可通过。切到后台、离开页面、达标或 60 秒到时都会停止测音。另有不使用麦克风的频率判断练习，阈值为 15 音分。无伴奏、歌曲或录音。

直接打开 [离线文件](https://github.com/shengtenghou4-star/pitch-hold/releases/download/v1.0.0-rc.2/pitch-hold.html)，或把这个文件单独放到静态站点。无需账号和安装，现代 Chromium 浏览器可断网使用。右上角可切换语言、管理进度、查看可选统计。浏览器限制本地存储或设备权限时，可使用下方本机服务。

快速练习每轮五题。查看答案记一次未通过，答错的题可以重试或在复习中重做。设置菜单可以备份、导入和清空快速练习记录。麦克风数据只在本机处理，统计中不含声音和音高轨迹。 请只导入可信文件。共享设备使用后应清除对应的浏览器站点数据。

## Quick start

Open index.html in a recent desktop browser. No account, dependencies or remote calls are required for offline practice. The top-right language menu changes the interface and quick prompts. English practice material and technical terms keep their teaching language. The meter needs microphone permission. Audio stays on your device. Usage counters are off by default. The optional local server accepts counts only when a participant chooses to send them.

简体中文 · 繁體中文 · English · 日本語 · 한국어 · Español · Français · Deutsch · Português · Русский · العربية

## 本地开发

需要 Python 3.10 或更高版本，仅用标准库。直接运行第一行即可从当前目录的源码生成 index.html。第二行用于本机试用，默认监听 127.0.0.1 的 8819 端口。

```sh
python build.py
python server.py --open
```

独立入口由 app.js 和 controls.js 管理，feature.js 包含本项目的专用操作，rounds.js 生成题目，lang.js 提供语言表，state.js 管理本机进度和自愿统计。请修改源码后重新构建。构建同时更新 docs/index.html，供 GitHub Pages 使用。

[统计与隐私说明](PRIVACY.md) · [版本说明](RELEASE.md)

## License

[MIT](LICENSE) · Pitch Hold contributors.
