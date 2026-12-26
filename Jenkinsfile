
pipeline {
    agent any

    tools {
        jdk 'JDK-21'
        maven 'Maven-3.9.9'
    }

    stages {
        stage('Checkout') {
            steps {
                git branch: 'main',
                    url: 'https://github.com/Ramyaaaa12/Student_Management_System.git'
            }
        }

        stage('Build and Test') {
            steps {
                bat 'mvnw.cmd clean test package'
            }
        }

        stage('Build Docker Image') {
            steps {
                bat 'docker build -t student-management-backend .'
            }
        }
    }
}




