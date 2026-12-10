# FullstackAWS – Deployment Guide

## 1. Project Overview

This project is a full-stack Employee Management Application built using:

- Frontend: React + TypeScript + Vite
- Backend: Node.js + Express.js
- API communication: Fetch API
- Source Control: GitHub
- Containerization: Docker
- Cloud Platform: AWS

**Objective:** Understand and implement a real-world CI/CD deployment pipeline similar to an enterprise application deployment process.

## 2. Current Project Structure

```text
FullstackAWS/
├── .github/
│   └── workflows/
├── awsfullstack/
│   ├── src/
│   ├── public/
│   ├── server/
│   │   ├── src/
│   │   ├── app.js
│   │   └── server.js
│   └── package.json
├── deployment/
│   ├── README.md
│   ├── architecture.md
│   ├── docker/
│   └── aws/
└── README.md
```

## 3. Deployment Architecture – Target Design

```text
Developer
   |
   v
GitHub Repository
   |
   v
GitHub Actions
   |
   | Package application ZIP
   v
Amazon S3
   |
   v
AWS CodeBuild
   |
   | Build Docker Images
   v
Amazon ECR
   |
   v
Amazon ECS (Fargate)
   |
   v
Application Load Balancer
   |
   v
End Users
```

Supporting AWS services:

- IAM – Identity and Access Management
- STS – Temporary security credentials
- VPC – Network isolation
- Security Groups – Network access control
- Secrets Manager – Secure application secrets
- CloudWatch – Logs and monitoring
- Route 53 – DNS management
- ACM – SSL/TLS certificates

*This is our proposed learning architecture. We will validate and refine it during implementation.*

## 4. AWS Environment

| Configuration | Value |
|---|---|
| Cloud Provider | AWS |
| Region | Asia Pacific (Hyderabad) |
| Region Code | ap-south-2 |
| Initial Budget | ₹0 |
| Initial Approach | Local preparation |

**Important:** No billable AWS resources will be created without explicit approval.

## 5. Implementation Roadmap

### Phase 1 – Application Preparation

- [x] React frontend created
- [x] Node.js backend created
- [x] Express API configured
- [x] Local backend tested
- [x] Backend listening on 0.0.0.0
- [ ] Production frontend API configuration
- [ ] Frontend production build verification

### Phase 2 – Docker

- [ ] Install Docker Desktop
- [ ] Create frontend Dockerfile
- [ ] Create backend Dockerfile
- [ ] Create Docker Compose configuration
- [ ] Build Docker images
- [ ] Run containers locally
- [ ] Test frontend-to-backend communication

### Phase 3 – GitHub Actions

- [x] GitHub repository created
- [x] Development branch configured
- [x] Main branch protection configured
- [x] Automatic Pull Request workflow created
- [ ] Deployment workflow preparation
- [ ] AWS OIDC authentication configuration

### Phase 4 – Amazon S3

- [ ] Understand S3 buckets
- [ ] Understand object storage
- [ ] Prepare ZIP packaging process
- [ ] Configure deployment artifact upload

### Phase 5 – AWS CodeBuild

- [ ] Understand buildspec.yml
- [ ] Configure build environment
- [ ] Download ZIP from S3
- [ ] Build Docker images
- [ ] Push images to ECR

### Phase 6 – Amazon ECR

- [ ] Understand container repositories
- [ ] Create repositories
- [ ] Configure image tagging
- [ ] Push Docker images

### Phase 7 – Amazon ECS Fargate

- [ ] Understand ECS clusters
- [ ] Understand task definitions
- [ ] Configure container definitions
- [ ] Configure task networking
- [ ] Deploy application services

### Phase 8 – Networking and Security

- [ ] Understand VPC
- [ ] Understand public and private subnets
- [ ] Configure security groups
- [ ] Understand Application Load Balancer
- [ ] Configure Route 53
- [ ] Configure ACM certificates

### Phase 9 – Monitoring

- [ ] Configure CloudWatch logs
- [ ] Monitor ECS services
- [ ] Understand deployment failures
- [ ] Implement troubleshooting

## 6. Deployment Principles

1. All source code must be maintained in GitHub.
2. Use development branches and Pull Requests.
3. Never commit credentials or `.env` files.
4. Use GitHub OIDC instead of permanent AWS access keys.
5. Use environment variables for application configuration.
6. Build and test Docker images locally before AWS deployment.
7. Use CloudWatch for application and infrastructure monitoring.
8. Understand the purpose of every AWS service before implementing it.

## 7. Current Status

**Current stage:** Local application verification completed.

**Next milestone:** Docker containerization and local testing.

**Long-term objective:** Implement an enterprise-style AWS CI/CD deployment pipeline and understand each component technically.
