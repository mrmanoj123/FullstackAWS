# FullstackAWS – AWS Deployment Architecture

## 1. Architecture Overview

The application consists of two main components:

- React + TypeScript frontend
- Node.js + Express backend

The target deployment architecture uses GitHub Actions, Amazon S3, AWS CodeBuild, Amazon ECR, Amazon ECS Fargate and an Application Load Balancer.

## 2. High-Level Architecture

```text
                    DEVELOPER
                        |
                        v
                 GITHUB REPOSITORY
                        |
                        v
                 GITHUB ACTIONS
                        |
                 Package Application
                        |
                        v
                    AMAZON S3
                 Deployment ZIP
                        |
                        v
                  AWS CODEBUILD
                        |
                 Build Docker Images
                        |
                        v
                    AMAZON ECR
                  Docker Images
                        |
                        v
                   AMAZON ECS
                     FARGATE
                        |
                        v
              APPLICATION LOAD BALANCER
                        |
                        v
                    END USERS
```

## 3. Deployment Components

### 3.1 GitHub

Purpose:
- Store application source code.
- Maintain development and production branches.
- Manage Pull Requests.
- Trigger automated workflows.

### 3.2 GitHub Actions

Purpose:
- Execute automated CI/CD workflows.
- Package application files.
- Upload deployment ZIP files to Amazon S3.
- Authenticate with AWS using OIDC.

### 3.3 Amazon S3

Purpose:
- Store deployment ZIP files.
- Maintain versioned deployment artifacts.
- Provide artifacts to AWS CodeBuild.

### 3.4 AWS CodeBuild

Purpose:
- Download deployment ZIP files from S3.
- Install dependencies.
- Build frontend assets.
- Build backend and frontend Docker images.
- Push Docker images to Amazon ECR.

### 3.5 Amazon ECR

Purpose:
- Store Docker container images.
- Maintain image versions and tags.
- Provide container images to Amazon ECS.

### 3.6 Amazon ECS Fargate

Purpose:
- Run containerized frontend and backend applications.
- Manage container lifecycle.
- Maintain desired running task count.
- Restart unhealthy or failed tasks as configured.

### 3.7 Application Load Balancer

Purpose:
- Receive incoming HTTP/HTTPS traffic.
- Route requests to the appropriate application service.
- Perform health checks.
- Distribute traffic across healthy targets.

## 4. AWS Networking Architecture

The target network contains:

- Amazon VPC
- Public subnets
- Private subnets
- Internet Gateway
- Route Tables
- Security Groups
- Application Load Balancer

Conceptual layout:

```text
                  INTERNET
                      |
                      v
               INTERNET GATEWAY
                      |
                      v
                 PUBLIC SUBNET
                      |
                      v
             APPLICATION LOAD BALANCER
                      |
                PRIVATE SUBNET
                 /          \
                v            v
          FRONTEND ECS    BACKEND ECS
             TASK           TASK
```

The final subnet and routing configuration will be decided during implementation.

## 5. Security Architecture

### IAM
Controls permissions for AWS services and users.

### STS
Provides temporary security credentials.

### OIDC
Allows GitHub Actions to authenticate with AWS without storing permanent AWS access keys.

### Security Groups
Control inbound and outbound network traffic.

### Secrets Manager
Stores sensitive application configuration and credentials.

## 6. Monitoring Architecture

Amazon CloudWatch will be used for:

- Application logs.
- Container logs.
- ECS service monitoring.
- Deployment troubleshooting.
- Metrics and alarms.

## 7. Application Request Flow

1. A user opens the application URL.
2. The Application Load Balancer receives the request.
3. The request is routed to the frontend service.
4. The frontend sends API requests to the backend.
5. The backend processes the request.
6. The backend returns the response.
7. The frontend displays the data.

## 8. Important Architecture Decisions

- Frontend and backend will initially be built as separate Docker images.
- Docker images will be stored in Amazon ECR.
- ECS Fargate will run the containers.
- AWS resources will be created only after local testing and explicit budget approval.
- The architecture is a proposed learning design and will be refined as implementation progresses.

## 9. Current Implementation Status

| Component | Status |
|---|---|
| React frontend | Developed |
| Node.js backend | Developed |
| GitHub repository | Configured |
| GitHub Actions PR workflow | Working |
| Local application | Tested |
| Docker | Pending |
| AWS infrastructure | Pending |

## 10. Next Milestone

Prepare frontend and backend Dockerfiles and run both containers locally using Docker Compose.
