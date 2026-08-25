pipeline {
    agent any

    environment {
        CI = 'true'
        PORT = '3000'
        BASE_URL = 'http://127.0.0.1:3000'
    }

    stages {
        stage('Checkout') {
            steps { checkout scm }
        }
        stage('Install dependencies') {
            steps { bat 'npm install' }
        }
        stage('Build application') {
            steps { bat 'npm run build' }
        }
        stage('Start application') {
            steps {
                bat 'start "React app" /b cmd /c "npm start > react-app.log 2>&1"'
                bat 'npx wait-on %BASE_URL%'
            }
        }
        stage('Run Selenium tests') {
            steps { bat 'npm run selenium' }
        }
    }

    post {
        always {
            archiveArtifacts artifacts: 'react-app.log', allowEmptyArchive: true
            bat 'taskkill /FI "WINDOWTITLE eq React app" /T /F 2>NUL || exit 0'
        }
    }
}
