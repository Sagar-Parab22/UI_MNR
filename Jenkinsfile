// Jenkinsfile for the 'mnr' web application UI
pipeline {
    agent any

    environment {
        AZURE_CREDENTIALS_ID = 'UAT-azure-Jenkins-SP'
        STORAGE_ACCOUNT_NAME = 'jeddahuatstgaccmnr'
        NODEJS_TOOL_NAME = 'NodeJS_20'
        AZURE_SUBSCRIPTION_ID = 'f3f1f643-38c1-4aee-b02d-b57cf182e0ab'
    }

    triggers {
        githubPush()
    }

    stages {
        stage('Checkout Code') {
            steps {
                git branch: 'main', credentialsId: 'github-credentials', url: 'https://github.com/envecon-software/MnR_UI.git'
            }
        }

        stage('Prepare Environment & Install Global CLI') {
            steps {
                nodejs(NODEJS_TOOL_NAME) {
                    sh 'npm install -g @angular/cli@18 --legacy-peer-deps'
                }
            }
        }

        stage('Install Project Dependencies') {
            steps {
                nodejs(NODEJS_TOOL_NAME) {
                    sh 'rm -f package-lock.json'
                    sh 'npm install --legacy-peer-deps'
                }
            }
        }

        stage('Build Project') {
            steps {
                nodejs(NODEJS_TOOL_NAME) {
                    sh 'ng build --configuration=prod'
                    sh 'ls -la dist'
                }
            }
        }

        stage('Install Azure CLI') {
            steps {
                sh '''
                    if ! command -v az &> /dev/null
                    then
                        echo "Azure CLI not found. Attempting installation for RHEL/CentOS..."
                        sudo rpm --import https://packages.microsoft.com/keys/microsoft.asc
                        echo "[azure-cli]\\nname=Azure CLI\\nbaseurl=https://packages.microsoft.com/yumrepos/azure-cli\\nenabled=1\\ngpgcheck=1\\ngpgkey=https://packages.microsoft.com/keys/microsoft.asc" | sudo tee /etc/yum.repos.d/azure-cli.repo
                        sudo yum install -y azure-cli
                    else
                        echo "Azure CLI already installed."
                    fi
                '''
            }
        }

        stage('Upload to Azure Blob Storage') {
            steps {
                script {
                    // This variable is no longer needed since each app has its own storage account
                    // def appName = 'mnr'

                    // The source path for the built files, corrected based on the project name.
                    def sourcePath = "./dist/mnr/browser"
                    def storageUrl = "https://${env.STORAGE_ACCOUNT_NAME}.blob.core.windows.net/\$web/"

                    // Use `withCredentials` to securely access the dedicated SAS token.
                    withCredentials([string(credentialsId: 'azure-blob-sas-token-mnr', variable: 'AZURE_SAS_TOKEN')]) {
                        echo "☁️ Uploading build to Azure Blob Static Website..."

                        // The destination path now points to the root of the $web container.
                        sh "azcopy copy '${sourcePath}' '${storageUrl}?${env.AZURE_SAS_TOKEN}' --recursive"

                        echo "✅ Successfully uploaded to Azure Blob Storage."
                    }
                }
            }
        }
    }

    post {
        always {
            cleanWs()
        }
        success {
            echo 'Deployment successful!'
        }
        failure {
            echo 'Deployment failed!'
        }
    }
}
