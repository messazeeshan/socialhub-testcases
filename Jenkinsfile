pipeline {
    agent any
    
    environment {
        HEADLESS = 'true'
        BASE_URL = 'http://localhost:3000'
        NODE_VERSION = '18'
    }
    
    tools {
        nodejs "NodeJS ${NODE_VERSION}"
    }
    
    stages {
        stage('Checkout') {
            steps {
                echo 'Checking out code...'
                checkout scm
            }
        }
        
        stage('Install Application Dependencies') {
            steps {
                echo 'Installing application dependencies...'
                sh 'npm install'
            }
        }
        
        stage('Build Application') {
            steps {
                echo 'Building Next.js application...'
                sh 'npm run build'
            }
        }
        
        stage('Start Application') {
            steps {
                echo 'Starting application in background...'
                sh '''
                    nohup npm start &
                    echo $! > .pidfile
                    sleep 10
                '''
            }
        }
        
        stage('Wait for Application') {
            steps {
                echo 'Waiting for application to be ready...'
                retry(10) {
                    sh 'curl -f http://localhost:3000 || sleep 5'
                }
            }
        }
        
        stage('Install Test Dependencies') {
            steps {
                echo 'Installing test dependencies...'
                dir('tests') {
                    sh 'npm install'
                }
            }
        }
        
        stage('Run Selenium Tests') {
            steps {
                echo 'Running Selenium test suite...'
                dir('tests') {
                    sh 'npm test'
                }
            }
        }
    }
    
    post {
        always {
            echo 'Stopping application...'
            sh '''
                if [ -f .pidfile ]; then
                    kill $(cat .pidfile) || true
                    rm .pidfile
                fi
            '''
            
            echo 'Archiving test artifacts...'
            archiveArtifacts artifacts: 'tests/screenshots/*.png', allowEmptyArchive: true
            
            echo 'Cleaning up workspace...'
            cleanWs()
        }
        
        success {
            echo 'All tests passed successfully! ✓'
        }
        
        failure {
            echo 'Tests failed! Please check the logs.'
        }
    }
}
