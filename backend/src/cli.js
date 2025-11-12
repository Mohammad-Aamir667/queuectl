#!/usr/bin/env node
const { program } = require("commander");
const chalk = require("chalk");

// Define CLI commands
program
    .command("enqueue <job>")
    .description("Add a new job to the queue")
    .action((job) => {
        console.log(chalk.green(`Enqueue called with job: ${job}`));
    });

program
    .command("worker <action>")
    .description("Start or stop a worker")
    .action((action) => {
        console.log(chalk.blue(`Worker action: ${action}`));
    });

program
    .command("list")
    .description("List all jobs (placeholder)")
    .action(() => {
        console.log(chalk.yellow("Listing jobs..."));
    });

// Parse the CLI arguments
program.parse(process.argv);
