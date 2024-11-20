const express = require('express');
const cors = require('cors');
const { exec } = require('child_process');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(cors({ origin: 'https://local.snwit.com:8001' }));
app.use(express.json());

const projectPath = path.join(__dirname, 'expo-project');
let clients = [];

// 清理生成的项目
function cleanUpProject() {
  if (fs.existsSync(projectPath)) {
    fs.rmSync(projectPath, { recursive: true, force: true });
    console.log('已清理生成的 Expo 项目文件夹');
  }
}

// 处理 SSE 连接
app.get('/event-stream', (req, res) => {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');

  clients.push(res);

  req.on('close', () => {
    clients = clients.filter((client) => client !== res);
  });
});

// 发送事件给所有连接的客户端
function sendEvent(data) {
  clients.forEach((client) => {
    client.write(`data: ${JSON.stringify(data)}\n\n`);
  });
}

// 创建 Expo 项目并逐步执行
app.post('/create-expo-project', (req, res) => {
  const { projectFiles } = req.body;

  if (!projectFiles || typeof projectFiles !== 'object') {
    sendEvent({ step: 'error', message: 'Invalid project files data' });
    return res.status(400).end();
  }

  // 第一步：创建项目
  sendEvent({ step: 'create', message: '正在创建 Expo 项目...' });
  console.log('正在创建 Expo 项目...');
  exec('npx create-expo-app expo-project --no-install', (error, stdout, stderr) => {
    if (error) {
      sendEvent({ step: 'error', message: 'Expo 项目创建失败', details: stderr });
      console.log('Expo 项目创建失败', stderr);
      cleanUpProject();
      return res.status(500).end();
    }
    console.log('Expo 项目创建完成');
    sendEvent({ step: 'writeFiles', message: '写入项目文件...' });

    // 第二步：写入文件
    const packageJsonPath = path.join(projectPath, 'package.json');
    let packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));

    for (const [filename, content] of Object.entries(projectFiles)) {
      let inputContent = content;
      if (filename === '/package.json') {
        const dependencies = JSON.parse(content).dependencies;
        packageJson.dependencies = { ...packageJson.dependencies, ...dependencies };
        inputContent = JSON.stringify(packageJson);
      }
      const filePath = path.join(projectPath, filename);
      fs.mkdirSync(path.dirname(filePath), { recursive: true });
      fs.writeFileSync(filePath, inputContent, 'utf8');
      console.log(`已写入文件: ${filePath}`);
    }

    // 第三步：安装依赖
    sendEvent({ step: 'install', message: '安装项目依赖...' });
    exec(
      'yarn install --ignore-engines --registry https://mirrors.cloud.tencent.com/npm/',
      { cwd: projectPath },
      (installError, installStdout, installStderr) => {
        if (installError) {
          sendEvent({ step: 'error', message: '依赖安装失败', details: installStderr });
          cleanUpProject();
          return res.status(500).end();
        }
        console.log('依赖安装完成');
        sendEvent({ step: 'done', message: '项目创建和依赖安装完成' });
      },
    );
  });
  // 第五步：打包 APK
  sendEvent({ step: 'build', message: '开始打包 APK...' });
  exec(
    'gradlew.bat assembleRelease', // Windows 上使用 gradlew.bat
    { cwd: path.join(projectPath, 'android') }, // 指向 android/ 目录
    (buildError, buildStdout, buildStderr) => {
      if (buildError) {
        sendEvent({ step: 'error', message: 'APK 打包失败', details: buildStderr });
        cleanUpProject();
        return res.status(500).end();
      }
      console.log('APK 打包完成');
      sendEvent({
        step: 'apkReady',
        message: 'APK 已打包完成，位于 /android/app/build/outputs/apk/release/app-release.apk',
      });

      // 你可以在这里进一步处理 APK，如提供下载链接等
    },
  );
  res.status(202).end();
});

app.listen(3001, () => console.log('Server is running on port 3001'));
