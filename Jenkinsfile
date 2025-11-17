pipeline {
    agent { label 'Linux' }

    environment {
        AZURE_CREDENTIALS_ID = 'UAT-azure-Jenkins-SP'
        STORAGE_ACCOUNT_NAME = 'jeddahuatstgaccmnr'
        NODEJS_TOOL_NAME = 'NodeJS_20'
        AZURE_SUBSCRIPTION_ID = 'f3f1f643-38c1-4aee-b02d-b57cf182e0ab'
        WEB_APP_DIST_PATH = 'dist/mnr/browser'
        AZURE_CONTAINER_NAME = '$web'

        // npm global/cache directories under Jenkins home
        NPM_CONFIG_PREFIX = '/home/jenkins/.npm-global'
        NPM_CONFIG_CACHE  = '/home/jenkins/.npm-cache'
        PATH = "/home/jenkins/.npm-global/bin:${env.PATH}"
    }

    triggers {
        githubPush()
    }

    stages {

        stage('Checkout Code') {
            steps {
                echo 'Checking out the project from Git...'
                checkout scm
            }
        }

        stage('Install Angular CLI Locally & Project Dependencies') {
            steps {
                nodejs(NODEJS_TOOL_NAME) {
                    sh '''
                        mkdir -p $NPM_CONFIG_PREFIX $NPM_CONFIG_CACHE
                        echo "Installing local Angular CLI..."
                        npm install @angular/cli@18 --legacy-peer-deps

                        echo "Installing project dependencies..."
                        rm -f package-lock.json
                        npm install --legacy-peer-deps
                    '''
                }
            }
        }

        stage('Build Project') {
            steps {
                nodejs(NODEJS_TOOL_NAME) {
                    sh '''
                        echo "Building Angular project..."
                        npx ng build --configuration=uat

                        echo "Build output folders:"
                        ls -la dist
                    '''
                }
            }
        }

        stage('Install Azure CLI') {
            steps {
                sh '''
                    if ! command -v az &> /dev/null
                    then
                        echo "Azure CLI not found. Installing..."
                        sudo rpm --import https://packages.microsoft.com/keys/microsoft.asc
                        echo "[azure-cli]
name=Azure CLI
baseurl=https://packages.microsoft.com/yumrepos/azure-cli
enabled=1
gpgcheck=1
gpgkey=https://packages.microsoft.com/keys/microsoft.asc" | sudo tee /etc/yum.repos.d/azure-cli.repo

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

                        echo "Cleaning previous deployment..."
                        az storage blob delete-batch --source \$AZURE_CONTAINER_NAME --account-name \$STORAGE_ACCOUNT_NAME --subscription \$AZURE_SUBSCRIPTION_ID --auth-mode login

                        echo "Uploading new build to Azure Blob Storage..."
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
