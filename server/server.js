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

  clients.push(res); // 保存连接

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

// 执行命令的 Promise 封装
function execPromise(command) {
  return new Promise((resolve, reject) => {
    exec(command, (error, stdout, stderr) => {
      if (error) {
        reject(stderr);
      } else {
        resolve(stdout);
      }
    });
  });
}

// 创建 Expo 项目
app.post('/create-expo-project', async (req, res) => {
  const { projectFiles } = req.body;

  if (!projectFiles || typeof projectFiles !== 'object') {
    sendEvent({ step: 'error', message: 'Invalid project files data' });
    return res.status(400).end();
  }

  // 第一步：创建项目
  sendEvent({ step: 'create', message: '正在创建 Expo 项目...' });
  console.log('正在创建 Expo 项目...');
  try {
    console.log('开始创建 Expo 项目...');
    await execPromise('npx create-expo-app expo-project'); // 等待项目创建完成
    console.log('Expo 项目创建完成');

    sendEvent({ step: 'writeFiles', message: '写入项目文件...' });

    // 第二步：写入文件
    console.log('开始写入项目文件...');
    for (const [filename, content] of Object.entries(projectFiles)) {
      const filePath = path.join(projectPath, filename);
      fs.mkdirSync(path.dirname(filePath), { recursive: true });
      fs.writeFileSync(filePath, content, 'utf8');
      console.log(`已写入文件: ${filePath}`);
    }

    sendEvent({ step: 'done', message: '项目创建完成' });
    console.log('所有文件写入完成');
  } catch (error) {
    sendEvent({ step: 'error', message: '操作失败', details: error });
    cleanUpProject();
  }

  res.status(202).end(); // 接受请求并处理
});

app.listen(3001, () => console.log('Server is running on port 3001'));
