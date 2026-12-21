# AWS Certified Developer - Associate (DVA-C03): Exam Topics

Selaras dengan panduan resmi AWS untuk DVA-C03 yang menggantikan DVA-C02 mulai 1 Desember 2026
(https://docs.aws.amazon.com/aws-certification/latest/developer-associate-03/developer-associate-03.html).

| Domain | Bobot |
|---|---|
| 1. Development with AWS Services | 30% |
| 2. Security | 26% |
| 3. Testing and Deployment | 22% |
| 4. Troubleshooting and Optimization | 22% |

## Domain 1: Development with AWS Services

### 1.1 Develop code for applications that are hosted on AWS
- 1.1.1 Identify tightly coupled and loosely coupled systems, and use AWS services to decouple system components
- 1.1.2 Choose between synchronous and asynchronous patterns (for example, Amazon API Gateway synchronous invocation, Amazon SQS based asynchronous processing, Amazon EventBridge event-driven workflows)
- 1.1.3 Create and maintain fault-tolerant and resilient applications (for example, by configuring retry with backoff, graceful degradation)
- 1.1.4 Create, extend, and maintain APIs (for example, configure response/request transformations, by enforcing validation rules)
- 1.1.5 Develop code that interacts with AWS services by using APIs and AWS SDKs
- 1.1.6 Manage streaming data by using AWS services
- 1.1.7 Serialize and deserialize data to integrate application code with AWS services
- 1.1.8 Implement event-driven patterns (for example, by using EventBridge, Amazon S3 Event Notifications, Amazon SQS, Amazon SNS)
- 1.1.9 Use AI-assisted development tools to generate, review, and optimize code (for example, spec-driven code generation, automated code reviews, intelligent code completion, refactoring suggestions, security scanning)
- 1.1.10 Integrate managed AWS AI services into applications

### 1.2 Develop code for AWS Lambda
- 1.2.1 Grant Lambda functions access to private resources in VPCs
- 1.2.2 Configure Lambda functions by defining environment variables and parameters (for example, memory, concurrency, timeout, runtime, handler, layers, extensions)
- 1.2.3 Handle event lifecycles and errors (for example, by using Lambda destinations, dead-letter queues)
- 1.2.4 Integrate Lambda functions with AWS services by using code, event source mappings, and destinations (for example, API Gateway, Amazon DynamoDB)

### 1.3 Use data stores during application development
- 1.3.1 Manage data lifecycles (for example, by using Amazon S3 Lifecycle policies, TTL, retention periods)
- 1.3.2 Choose AWS data stores (for example, Amazon ElastiCache, DynamoDB, Amazon S3, Amazon RDS) based on access patterns
- 1.3.3 Determine the appropriate caching solution based on data store selection
- 1.3.4 Configure DynamoDB to support applications (for example, by selecting high-cardinality partition keys, applying read consistency models, performing query and scan operations, by defining keys, attributes, and indexes)

## Domain 2: Security

### 2.1 Implement authentication and authorization mechanisms for applications and AWS services
- 2.1.1 Implement identity federation
- 2.1.2 Implement access control (for example, fine-grained permissions, security tokens, MFA)
- 2.1.3 Configure programmatic access to AWS
- 2.1.4 Use presigned URLs to provide secure, time-limited access (for example, by using Amazon S3 and Amazon CloudFront)
- 2.1.5 Make authenticated calls to AWS services
- 2.1.6 Define permissions for IAM principals (for example, users, roles, services) and resources
- 2.1.7 Assume an IAM role

### 2.2 Implement encryption and manage sensitive data by using AWS services
- 2.2.1 Apply encryption at rest and in transit
- 2.2.2 Manage certificates by using AWS services (for example, AWS Certificate Manager, AWS Private CA)
- 2.2.3 Select and apply client-side or server-side encryption
- 2.2.4 Use encryption keys to encrypt and decrypt data
- 2.2.5 Generate certificates and SSH keys for development purposes
- 2.2.6 Identify, mask, and limit access to sensitive data (for example, personally identifiable information [PII], protected health information [PHI]) by using AWS services
- 2.2.7 Use secret management services to secure sensitive data

### 2.3 Identify and mitigate security risks associated with using and integrating AI services into application development
- 2.3.1 Request and manage access to AI services
- 2.3.2 Use data privacy controls to transmit data to AI services (for example, by using VPC endpoints to establish private connectivity, ensuring that inputs and outputs are not used to train AI models)
- 2.3.3 Filter and control AI model inputs and outputs (for example, by applying content filtering, sensitive information detection, PII/PHI redaction, denied topic policies, prompt injection and manipulation protection)
- 2.3.4 Secure AI agent interactions (for example, by using tool-use authorization, session isolation, human-in-the-loop approval flows for sensitive actions)
- 2.3.5 Protect sensitive content in monitoring logs during interactions with AI services

## Domain 3: Testing and Deployment

### 3.1 Prepare application artifacts to be deployed to AWS
- 3.1.1 Manage dependencies for code modules (for example, environment variables, configuration files, container images) within packages
- 3.1.2 Build and manage container images for deployment (for example, by using Amazon ECR, Docker files, container image tagging, lifecycle policies)
- 3.1.3 Use code repositories in deployment environments
- 3.1.4 Manage environment-specific application configuration by using AWS services (for example, AWS AppConfig, AWS Systems Manager Parameter Store, AWS Secrets Manager, Amazon API Gateway, AWS Lambda)
- 3.1.5 Use API Gateway features and resources (for example, stage-specific URLs, endpoints)

### 3.2 Implement and automate application testing in AWS environments
- 3.2.1 Develop and validate tests (for example, by using AWS SAM, AWS CDK, AWS CloudFormation)
- 3.2.2 Use mock APIs for external dependencies by using AWS services and tools (for example, API Gateway)
- 3.2.3 Create application test events (for example, by using JSON payloads to test Lambda functions and API Gateway APIs)
- 3.2.4 Create and configure application environments (for example, Lambda aliases, container image tags, AWS Amplify branches, API Gateway APIs)
- 3.2.5 Use AWS AI tools to generate tests and automate repetitive testing workflows (for example, automated test execution, test result analysis, regression testing automation, test coverage)

### 3.3 Deploy code by using AWS continuous integration and continuous delivery (CI/CD) services
- 3.3.1 Use Lambda deployment packaging methods to optimize deployment efficiency (for example, .zip files, container images, layers)
- 3.3.2 Deploy containerized applications by using AWS container orchestration services (for example, Amazon ECS task definitions, Amazon EKS manifests, AWS Fargate launch types, rolling updates)
- 3.3.3 Use infrastructure as code (IaC) templates (for example, CloudFormation templates, AWS SAM templates)
- 3.3.4 Deploy application revisions to target environments by using AWS CodeDeploy
- 3.3.5 Use AWS CodePipeline to orchestrate CI/CD pipelines (for example, invoke pipelines from linked code repositories, orchestrate progression through multiple environments)
- 3.3.6 Implement deployment strategies for application releases (for example, blue/green, canary, rolling)
- 3.3.7 Implement automatic or manual rollback by using AWS services (for example, CloudFormation, CodeDeploy)
- 3.3.8 Use source control features to manage application versions and releases (for example, labels, branches)
- 3.3.9 Use AWS AI tools to support CI/CD workflows (for example, automated deployment approvals, environment provisioning, post-deployment validation)

## Domain 4: Troubleshooting and Optimization

### 4.1 Assist in a root cause analysis
- 4.1.1 Debug application code and service integration issues to identify defects
- 4.1.2 Interpret application metrics, logs, and traces
- 4.1.3 Query logs to find relevant data
- 4.1.4 Troubleshoot deployment failures by using output logs
- 4.1.5 Use AWS AI tools to analyze errors and to generate troubleshooting suggestions

### 4.2 Apply logging, monitoring, and observability best practices
- 4.2.1 Implement effective logging strategies to record application behavior and state (for example, by using structured logging for application events and user actions)
- 4.2.2 Implement code that emits custom metrics
- 4.2.3 Implement notification alerts for specific actions (for example, quota limits, deployment completions)
- 4.2.4 Implement tracing by using AWS services and tools
- 4.2.5 Monitor workload health (for example, by using application health checks, liveness and readiness probes)

### 4.3 Optimize applications by using AWS services and features
- 4.3.1 Apply concurrency concepts (for example, AWS Lambda provisioned concurrency, Amazon EC2 Auto Scaling, thread pool management, connection pooling)
- 4.3.2 Optimize memory and compute power for an application
- 4.3.3 Optimize application messaging (for example, by using Amazon SQS queues, Amazon SNS fan-out patterns)
- 4.3.4 Implement caching by using AWS services (for example, Amazon ElastiCache, Amazon DynamoDB Accelerator [DAX], Amazon CloudFront)
- 4.3.5 Detect performance bottlenecks by using AWS services (for example, Amazon CloudWatch)
- 4.3.6 Use AWS AI tools to identify optimization opportunities (for example, performance bottleneck detection, resource usage optimization, code efficiency improvement)

## In-Scope AWS Services

- **Analytics:** Amazon Athena, Amazon Data Firehose, Amazon Kinesis, Amazon OpenSearch Service
- **Application Integration:** Amazon EventBridge, Amazon SNS, Amazon SQS, AWS Step Functions
- **Compute:** Amazon EC2, AWS Elastic Beanstalk, AWS Lambda
- **Containers:** Amazon ECR, Amazon ECS, Amazon EKS
- **Database:** Amazon Aurora, Amazon DynamoDB, Amazon ElastiCache, Amazon RDS
- **Developer Tools:** AWS Amplify, AWS CloudShell, AWS CodeArtifact, AWS CodeBuild, AWS CodeDeploy, AWS CodePipeline, AWS X-Ray
- **Machine Learning and Artificial Intelligence:** Amazon Bedrock, Amazon Bedrock AgentCore, Amazon Quick, Kiro
- **Management and Governance:** AWS AppConfig, AWS CDK, AWS CloudFormation, AWS CloudTrail, Amazon CloudWatch, Amazon CloudWatch Logs, AWS CLI, AWS SAM, AWS Systems Manager
- **Networking and Content Delivery:** Amazon API Gateway, Amazon CloudFront, Elastic Load Balancing (ELB), AWS PrivateLink, Amazon Route 53, Amazon VPC
- **Security, Identity, and Compliance:** AWS Certificate Manager (ACM), Amazon Cognito, AWS IAM, AWS KMS, AWS Private CA, AWS Secrets Manager, AWS STS, AWS WAF
- **Storage:** Amazon EBS, Amazon EFS, Amazon S3, Amazon S3 Glacier
