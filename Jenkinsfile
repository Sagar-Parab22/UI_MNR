pipeline {
    agent any

    environment {
        AZURE_CREDENTIALS_ID = 'UAT-azure-Jenkins-SP'
        STORAGE_ACCOUNT_NAME = 'jeddahuatstgaccmnr'
        NODEJS_TOOL_NAME = 'NodeJS_20'
        AZURE_SUBSCRIPTION_ID = 'f3f1f643-38c1-4aee-b02d-b57cf182e0ab'
        WEB_APP_DIST_PATH = 'dist/mnr/browser'
        AZURE_CONTAINER_NAME = '$web'
        WEB_APP_CONFIG = 'uat'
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
                    sh 'cat angular.json' // Debug command to view the file
                    sh "ng build --configuration=${WEB_APP_CONFIG}"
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
                withCredentials([
                    string(credentialsId: 'UAT_AZURE_CLIENT_ID', variable: 'AZURE_CLIENT_ID'),
                    string(credentialsId: 'UAT_AZURE_CLIENT_SECRET', variable: 'AZURE_CLIENT_SECRET'),
                    string(credentialsId: 'UAT_AZURE_TENANT_ID', variable: 'AZURE_TENANT_ID')
                ]) {
                    sh """
                        echo "Logging into Azure..."
                        az login --service-principal -u \$AZURE_CLIENT_ID -p \$AZURE_CLIENT_SECRET --tenant \$AZURE_TENANT_ID

                        echo "Cleaning previous deployment from container..."
                        az storage blob delete-batch --source \$AZURE_CONTAINER_NAME --account-name \$STORAGE_ACCOUNT_NAME --subscription \$AZURE_SUBSCRIPTION_ID --auth-mode login

                        echo "Syncing Angular app files to Azure Blob Storage..."
                        cd \$WEB_APP_DIST_PATH
                        az storage blob upload-batch --overwrite --account-name \$STORAGE_ACCOUNT_NAME --destination \$AZURE_CONTAINER_NAME --source . --auth-mode login

                        echo "Deployment complete!"
                    """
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
