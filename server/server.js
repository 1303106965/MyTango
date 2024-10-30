const express = require('express');
const cors = require('cors');
const { exec } = require('child_process');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(cors({ origin: 'https://local.snwit.com:8001' }));
app.use(express.json());

const projectPath = path.join(__dirname, 'expo-project');

function cleanUpProject() {
  if (fs.existsSync(projectPath)) {
    fs.rmSync(projectPath, { recursive: true, force: true });
    console.log('已清理生成的 Expo 项目文件夹');
  }
}

app.post('/create-expo-project', (req, res) => {
  const { projectFiles } = req.body;
  res.setHeader('Content-Type', 'text/event-stream'); // 设置SSE头部

  if (!projectFiles || typeof projectFiles !== 'object') {
    res.write(
      `data: ${JSON.stringify({ step: 'error', message: 'Invalid project files data' })}\n\n`,
    );
    return res.end();
  }

  // 第一步：创建项目
  res.write(`data: ${JSON.stringify({ step: 'create', message: '正在创建Expo项目...' })}\n\n`);
  exec('npx create-expo-app expo-project', (error, stdout, stderr) => {
    if (error) {
      res.write(`data: ${JSON.stringify({ step: 'error', message: 'Expo 项目创建失败' })}\n\n`);
      cleanUpProject();
      return res.end();
    }

    // 第二步：写入文件
    res.write(`data: ${JSON.stringify({ step: 'writeFiles', message: '写入项目文件...' })}\n\n`);
    try {
      for (const [filename, content] of Object.entries(projectFiles)) {
        const filePath = path.join(projectPath, filename);
        fs.mkdirSync(path.dirname(filePath), { recursive: true });
        fs.writeFileSync(filePath, content, 'utf8');
      }
      res.write(`data: ${JSON.stringify({ step: 'done', message: '项目创建完成' })}\n\n`);
    } catch (fileError) {
      res.write(`data: ${JSON.stringify({ step: 'error', message: '文件写入失败' })}\n\n`);
      cleanUpProject();
    }
    res.end();
  });
});

app.listen(3001, () => console.log('Server is running on port 3001'));
