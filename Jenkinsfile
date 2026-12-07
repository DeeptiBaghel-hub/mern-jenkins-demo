pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Backend Install and Test') {
            steps {
                dir('backend') {
                    sh 'npm install'
                    sh 'npm test'
                }
            }
        }

        stage('Frontend Install and Build') {
            steps {
                dir('frontend') {
                    sh 'npm install'
                    sh 'npm run build'
                }
            }
        }

        stage('Deploy (Demo)') {
            steps {
                sh 'mkdir -p deploy'
                sh 'cp -r frontend/dist deploy/frontend'
                echo 'Demo deployment copied the React build into the Jenkins workspace.'
            }
        }
    }

    post {
        success {
            echo 'MERN application build and tests completed successfully!'
        }
        failure {
            echo 'MERN pipeline failed. Check the stage logs above.'
        }
        always {
            echo 'Pipeline execution finished.'
        }
    }
}