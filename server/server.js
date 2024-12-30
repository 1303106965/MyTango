const express = require('express');
const cors = require('cors');
const { exec } = require('child_process');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(cors({ origin: 'https://local.snwit.com:8001' }));
app.use(express.json());

const projectPath = path.join(__dirname, 'RNProject'); // 将项目路径改为 RNProject
const nodeModulesPath = path.join(projectPath, 'node_modules');
const srcPath = path.join(projectPath, 'src');
let clients = [];
console.log(projectPath);
// 清理生成的项目（仅删除 node_modules 和 src 文件夹）
function cleanUpProject() {
  if (fs.existsSync(nodeModulesPath)) {
    fs.rmSync(nodeModulesPath, { recursive: true, force: true });
    console.log('已清理 node_modules 文件夹');
  }
  if (fs.existsSync(srcPath)) {
    fs.rmSync(srcPath, { recursive: true, force: true });
    console.log('已清理 src 文件夹');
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

// 使用现有 React Native 项目并逐步执行
app.post('/update-rn-project', (req, res) => {
  const { projectFiles } = req.body;

  if (!projectFiles || typeof projectFiles !== 'object') {
    sendEvent({ step: 'error', message: 'Invalid project files data' });
    return res.status(400).end();
  }

  // 第一步：清理项目
  sendEvent({ step: 'clean', message: '清理项目目录...' });
  console.log('清理项目目录...');
  cleanUpProject();

  // 第二步：写入文件
  sendEvent({ step: 'writeFiles', message: '写入项目文件...' });
  console.log('写入项目文件...');
  const packageJsonPath = path.join(projectPath, 'package.json');
  let packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));

  for (const [filename, content] of Object.entries(projectFiles)) {
    let inputContent = content;
    if (filename === '/package.json') {
      const dependencies = JSON.parse(content).dependencies;
      packageJson.dependencies = { ...packageJson.dependencies, ...dependencies };
      inputContent = JSON.stringify(packageJson, null, 2); // Beautify JSON for readability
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
        console.log('依赖安装失败', installStderr);
        return res.status(500).end();
      }
      console.log('依赖安装完成');
      sendEvent({ step: 'done', message: '项目初始化和依赖安装完成' });

      // 第四步：打包 APK 或其他操作
      sendEvent({ step: 'build', message: '开始打包 APK 或进行其他操作...' });
      // exec(
      //   'eas build -p android --profile preview --non-interactive',
      //   { cwd: projectPath },
      //   (buildError, buildStdout, buildStderr) => {
      //     if (buildError) {
      //       sendEvent({ step: 'error', message: '打包失败', details: buildStderr });
      //       console.log('打包失败', buildStderr);
      //       return res.status(500).end();
      //     }

      //     const downloadUrlMatch = buildStdout.match(/https:\/\/expo\.dev\/artifacts\/eas\/[^ ]+/);
      //     const downloadUrl = downloadUrlMatch ? downloadUrlMatch[0] : null;

      //     if (downloadUrl) {
      //       console.log('打包完成，下载链接:', downloadUrl);
      //       sendEvent({
      //         step: 'apkReady',
      //         message: '打包完成',
      //         downloadUrl,
      //       });
      //       res.status(200).json({ success: true, downloadUrl });
      //     } else {
      //       console.log('打包成功但未找到下载链接');
      //       sendEvent({ step: 'error', message: '打包成功但未找到下载链接' });
      //       res.status(500).end();
      //     }
      //   },
      // );
    },
  );
});

app.listen(3001, () => console.log('Server is running on port 3001'));
