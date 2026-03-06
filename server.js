#!/usr/bin/env node

import inquirer from 'inquirer';
import chalk from 'chalk';

const askProjectName = async () => {
    console.clear();
    
    // Sleek Branding
    console.log(chalk.bold.hex('#FFA500')(' 📦 PROJECT INITIALIZER'));
    console.log(chalk.dim(' ───────────────────────────────────'));

    try {
        const { projectName } = await inquirer.prompt([
            {
                type: 'input',
                name: 'projectName',
                message: chalk.white('What is your project name?'),
                default: 'my-new-project',
                // Adding a cool prefix like '📂' to the input line
                prefix: chalk.green('📂'), 
                validate: (input) => {
                    if (input.trim().length === 0) {
                        return chalk.red('Error: Project name is required!');
                    }
                    return true;
                }
            }
        ]);

        // Success Output
        console.log(chalk.dim(' ───────────────────────────────────'));
        console.log(`${chalk.green('✔')} ${chalk.bold('Configuration saved:')} ${chalk.cyan(projectName)}`);
        console.log(chalk.gray(' Proceeding to next steps...\n'));

        return projectName;

    } catch (error) {
        console.log(chalk.red('\n ✖ Action cancelled by user.'));
    }
};


const folders = [
  "config",
  "controllers",
  "models",
  "routes",
  "middleware",
  "utils"
];


import path from 'path'
import fs from 'fs'
import { dbContent, envContent, exitApp, gitIgnoreContent, packageData, serverDotJsContent, startLoader } from './tamplets.js';
import { exec } from "child_process";

const init = async () => {
    const projectName = await askProjectName();

    const currentDir = process.cwd();
    const projectPath = path.join(currentDir, projectName);
    const srcPath = path.join(projectPath, "src")

    if (fs.existsSync(projectPath)) {
    console.log(chalk.red("❌ Folder already exists"));
    process.exit(1);
    }

    //Create root project folder
    fs.mkdirSync(projectPath);

    //Create src folder
    fs.mkdirSync(srcPath) 

    //Createing server.js file
    const serverFilePath = path.join(projectPath, "server.js")
    fs.writeFileSync(serverFilePath, serverDotJsContent) 

    //Createing README.md file
    const READMEFilePath = path.join(projectPath, "README.md") 
    fs.writeFileSync(READMEFilePath, "")

    //Createing package.json file
    const packageFilePath = path.join(projectPath, "package.json")
    fs.writeFileSync(packageFilePath, JSON.stringify(packageData(projectName), null, 2))

    //Creating .gitignore file
    const gitignoreFilePath = path.join(projectPath, ".gitignore")
    fs.writeFileSync(gitignoreFilePath, gitIgnoreContent)
    
    //Creating .gitignore file
    const dotEnvFilePath = path.join(projectPath, ".env")
    fs.writeFileSync(dotEnvFilePath, envContent)

    //Make all required folder
    folders.forEach((folder) => {
        fs.mkdirSync(path.join(srcPath, folder), { recursive: true });
    });

    //Creating db.js file
    const dbFilePath = path.join(srcPath,"config", "db.js")
    fs.writeFileSync(dbFilePath, dbContent)

    console.log(
        `\n${chalk.green('✨')} ${chalk.white.bold('Generation Complete')}\n` +
        `${chalk.gray('│')}\n` +
        `${chalk.gray('└──')} ${chalk.green.bold('Service:')}  ${chalk.white(projectName)}\n` +
        `${chalk.gray('└──')} ${chalk.green.bold('Status:')}   ${chalk.cyan('Created Successfully')}\n` +
        `${chalk.gray('└──')} ${chalk.green.bold('Time:')}     ${chalk.gray(new Date().toLocaleTimeString())}\n`
    );
    
    
    console.log(chalk.cyan.bold("\n ⚡ SYSTEM UPDATE "));
    console.log(chalk.black.bgCyan(" PHASE ") + chalk.cyan(" ❯ Synchronizing Packages..."));
    console.log(chalk.dim(" ———————————————————————————————————— "));

    startLoader()

    console.log(
    chalk.bgWhite.black.bold(" AUTHOR ") + 
    chalk.bgHex('#6272a4').white.bold(" Satyam Sharma ") + 
    chalk.cyan(" ❯❯ ") + 
    chalk.hex('#12c2e9').underline("https://github.com/sharmasatyam121104-devloper")
    );

    exec("npm install", {cwd: projectPath}, (err)=>{
        if(err && err instanceof Error)
        {
        throw new Error(`Failed during dependency installation - ${err.message}`)
        }

        console.log("\n"); 
        const line = "━".repeat(projectName.length + 50);
        console.log(chalk.yellow(line));
        console.log(
        chalk.yellow("  ✨ ") + 
        chalk.bold.white(projectName.toUpperCase()) + 
        chalk.green(" dependency install  successfully! 🛰️")
        );
        console.log(chalk.yellow(line));

        // --- NEXT STEPS SECTION ---
        console.log("\n" + chalk.cyan.bold("  👉 NEXT STEPS:"));
        
        console.log(
        chalk.white("  1. Enter Dir: ") + chalk.bold.magenta(`cd ${projectName}`)
        );
        console.log(
        chalk.white("  2. Launch   : ") + chalk.bold.bgHex('#FF8C00').black(" npm run dev ")
        );
        
        exitApp()
    })
};

init();