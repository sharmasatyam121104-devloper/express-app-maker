export const serverDotJsContent = `
import connectDB from "./src/config/db.js";
connectDB();

import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
const app = express();

import chalk from 'chalk';
import boxen from 'boxen';

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Welcome to MyProject API',
    timestamp: new Date(),
    status: 'Server is running'
  });
});

const PORT = process.env.PORT || 3000;
const ENV = process.env.NODE_ENV || 'development';

app.listen(PORT, () => {
  const isDev =
    ENV.toLowerCase() === 'dev' || ENV.toLowerCase() === 'development';

  const envLabel = isDev ? ' DEVELOPMENT ' : ' PRODUCTION ';

  const message = [
    \`\${chalk.white('Server is up and running!')}\`,
    '',
    \`\${chalk.gray('Mode:    ')} \${isDev ? chalk.bgYellow.black(envLabel) : chalk.bgMagenta.white(envLabel)}\`,
    \`\${chalk.gray('Port:    ')} \${chalk.cyan(PORT)}\`,
    \`\${chalk.gray('Local:   ')} \${chalk.blue.underline(\`http://localhost:\${PORT}\`)}\`,
    '',
    \`\${chalk.dim('Logs are being recorded...')}\`
  ].join('\\n');

  const boxOptions = {
    padding: 1,
    margin: 1,
    borderStyle: 'round',
    borderColor: isDev ? 'yellow' : 'magenta',
    title: chalk.greenBright(' ⚡ Your Project '),
    titleAlignment: 'center'
  };

  console.log(boxen(message, boxOptions));
});

// -----------------------------------------------------------------------------
// SIMPLE SERVER (Optional)
// If you don't want to use Chalk & Boxen,
// remove the above app.listen() and uncomment the code below.
// -----------------------------------------------------------------------------

// app.listen(PORT, () => {
//   console.log(\`Server running on http://localhost:\${PORT}\`);
// });
`;


export const packageData = (projectName) => ({
  name: projectName,
  version: "1.0.0",
  type: "module",
  main: "server.js",
  scripts: {
    dev: "nodemon server.js",
    start: "node server.js"
  },
  dependencies: {
    express: "^4.18.2",
    mongoose: "^8.0.0",
    dotenv: "^16.6.1",
    chalk: "^5.6.2",
    boxen: "^8.0.1"
  },
  devDependencies: {
    nodemon: "^3.0.0"
  }
});

export const gitIgnoreContent = `
node_modules
.env
`;

export const envContent = `
NODE_ENV=dev
PORT=8080
MONGO_URI=mongodb://localhost:27017/mydb
`;

export const dbContent = `
import mongoose from "mongoose";
import dotenv from 'dotenv';
import chalk from 'chalk';

dotenv.config();

const connectDB = async () => {
  try {
    process.stdout.write(chalk.gray('  ⌛ Connecting to MongoDB... '));

    const conn = await mongoose.connect(process.env.MONGO_URI);

    process.stdout.clearLine(0);
    process.stdout.cursorTo(0);
    
    console.log(
      \`\${chalk.bgGreen.black(' MONGO ')} \${chalk.green('✔')} \${chalk.bold('Database Connected Successfully')}\`
    );
    
    console.log(
      \`\${chalk.gray('  └─ Host: ')}\${chalk.cyan.italic(conn.connection.host)}\\n\`
    );

  } catch (error) {
    console.log('\\n' + chalk.bgRed.white.bold(' DB ERROR '));
    console.error(chalk.red(\`  ✘ Message: \${error.message}\`));
    
    process.exit(1);
  }
};

export default connectDB;
`;


import chalk from "chalk";

export const startLoader = () => {
  const P = ["\\", "|", "/", "-"];
  let x = 0;
  return setInterval(() => {
    process.stdout.write(`\r${chalk.cyan(P[x++ % P.length])} ${chalk.white("Installing dependencies... ")}`);
  }, 100);
};

// *Exit the app with a message
export const exitApp = (message = null) => {
  console.log('\n' + chalk.red('─'.repeat(40)));
  console.log(`${chalk.bgRed.white.bold(' EXIT ')} ${chalk.red(message || 'Process terminated by user.')}`);
  console.log(chalk.red('─'.repeat(40)) + '\n');
  process.exit(); 
};