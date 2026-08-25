# devopsexp1

This repository contains a React application test experiment using Jenkins and Selenium.

A small Create React App deployment console with Selenium WebDriverJS, Mocha, and Chai UI tests.

## Run locally

Prerequisites: Node.js 16+, npm, and Chrome or Firefox. Selenium 4 uses the browser driver available on the machine or Selenium Manager.

```bash
npm install
npm start
```

In another terminal:

```bash
npm run selenium
```

Use `BROWSER=firefox npm run selenium` to run against Firefox. The test defaults to `http://localhost:3000`; override it with `BASE_URL`.

## Git and Jenkins

1. Create a GitHub/GitLab repository, then run `git init`, `git add .`, `git commit -m "Add React Selenium Jenkins pipeline"`, and add/push the remote.
2. In Jenkins, install Node.js, Git, Pipeline, and the browser/driver on the agent.
3. Create a Pipeline job, choose **Pipeline script from SCM**, select Git, enter the repository URL and credentials, and set the script path to `Jenkinsfile`.
4. Run **Build Now**. The pipeline checks out the repository, installs locked dependencies with `npm ci`, builds the app, starts it, waits for port 3000, and runs the Selenium suite.

The Jenkinsfile is written for a Windows Jenkins agent because this workspace is Windows-based. On Linux, replace the `bat` steps with equivalent `sh` commands.
