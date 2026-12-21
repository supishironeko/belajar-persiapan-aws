# AWS Certified Developer - Associate (DVA-C03): Exam Topics

Daftar topik masih mengikuti versi sebelumnya dan sedang disesuaikan. Bobot domain mengikuti panduan AWS untuk DVA-C03
(https://docs.aws.amazon.com/aws-certification/latest/developer-associate-03/developer-associate-03.html).

| Domain | Bobot |
|---|---|
| 1. Development with AWS Services | 30% |
| 2. Security | 26% |
| 3. Deployment | 22% |
| 4. Troubleshooting and Optimization | 22% |

## Domain 1: Development with AWS Services

### 1.1 Develop code for applications hosted on AWS
- 1.1.1 Describe architectural patterns (for example, event-driven, microservices, monolithic, choreography, orchestration, fanout)
- 1.1.2 Describe differences between stateful and stateless concepts
- 1.1.3 Describe differences between tightly coupled and loosely coupled components
- 1.1.4 Describe differences between synchronous and asynchronous patterns
- 1.1.5 Create fault-tolerant and resilient applications in a programming language (for example, Java, C#, Python, JavaScript, TypeScript, Go)
- 1.1.6 Create, extend, and maintain APIs (for example, response/request transformations, enforcing validation rules, overriding status codes)
- 1.1.7 Write and run unit tests in development environments (for example, using AWS SAM)
- 1.1.8 Write code to use messaging services
- 1.1.9 Write code that interacts with AWS services by using APIs and AWS SDKs
- 1.1.10 Handle streaming data using AWS services
- 1.1.11 Use Amazon Q Developer to assist with development
- 1.1.12 Use Amazon EventBridge to implement event-driven patterns
- 1.1.13 Implement resilient application code for third-party service integrations (for example, retry logic, circuit breakers, error handling patterns)

### 1.2 Develop code for AWS Lambda
- 1.2.1 Describe the access of private resources in VPCs from Lambda code
- 1.2.2 Configure Lambda functions by defining environment variables and parameters (for example, memory, concurrency, timeout, runtime, handler, layers, extensions, triggers, destinations)
- 1.2.3 Handle the event lifecycle and errors by using code (for example, Lambda Destinations, dead-letter queues)
- 1.2.4 Write and run test code by using AWS services and tools
- 1.2.5 Integrate Lambda functions with AWS services
- 1.2.6 Tune Lambda functions for optimal performance
- 1.2.7 Use Lambda functions to process and transform data in near real time

### 1.3 Use data stores in application development
- 1.3.1 Describe high-cardinality partition keys for balanced partition access
- 1.3.2 Describe database consistency models (for example, strongly consistent, eventually consistent)
- 1.3.3 Describe differences between query and scan operations
- 1.3.4 Define Amazon DynamoDB keys and indexing
- 1.3.5 Serialize and deserialize data to provide persistence to a data store
- 1.3.6 Use, manage, and maintain data stores
- 1.3.7 Manage data lifecycles
- 1.3.8 Use data caching services
- 1.3.9 Use specialized data stores based on access patterns (for example, Amazon OpenSearch Service)

## Domain 2: Security

### 2.1 Implement authentication and/or authorization for applications and AWS services
- 2.1.1 Use an identity provider to implement federated access (for example, Amazon Cognito, IAM)
- 2.1.2 Secure applications by using bearer tokens
- 2.1.3 Configure programmatic access to AWS
- 2.1.4 Make authenticated calls to AWS services
- 2.1.5 Assume an IAM role
- 2.1.6 Define permissions for IAM principals
- 2.1.7 Implement application-level authorization for fine-grained access control
- 2.1.8 Handle cross-service authentication in microservice architectures

### 2.2 Implement encryption by using AWS services
- 2.2.1 Define encryption at rest and in transit
- 2.2.2 Describe certificate management (for example, AWS Private CA)
- 2.2.3 Describe differences between client-side encryption and server-side encryption
- 2.2.4 Use encryption keys to encrypt or decrypt data
- 2.2.5 Generate certificates and SSH keys for development purposes
- 2.2.6 Use encryption across account boundaries
- 2.2.7 Enable and disable key rotation

### 2.3 Manage sensitive data in application code
- 2.3.1 Describe data classification (for example, personally identifiable information [PII], protected health information [PHI])
- 2.3.2 Encrypt environment variables that contain sensitive data
- 2.3.3 Use secret management services to secure sensitive data
- 2.3.4 Sanitize sensitive data
- 2.3.5 Implement application-level data masking and sanitization
- 2.3.6 Implement data access patterns for multi-tenant applications

## Domain 3: Deployment

### 3.1 Prepare application artifacts to be deployed to AWS
- 3.1.1 Manage the dependencies of the code module (for example, environment variables, configuration files, container images) within the package
- 3.1.2 Organize files and a directory structure for application deployment
- 3.1.3 Use code repositories in deployment environments
- 3.1.4 Apply application requirements for resources (for example, memory, cores)
- 3.1.5 Prepare application configurations for specific environments (for example, by using AWS AppConfig)

### 3.2 Test applications in development environments
- 3.2.1 Test deployed code by using AWS services and tools
- 3.2.2 Write integration tests and mock APIs for external dependencies
- 3.2.3 Test applications by using development endpoints (for example, configuring stages in Amazon API Gateway)
- 3.2.4 Deploy application stack updates to existing environments (for example, deploying an AWS SAM template to a different staging environment)
- 3.2.5 Test event-driven applications

### 3.3 Automate deployment testing
- 3.3.1 Create application test events (for example, JSON payloads for testing AWS Lambda, API Gateway, AWS SAM resources)
- 3.3.2 Deploy API resources to various environments
- 3.3.3 Create application environments that use approved versions for integration testing (for example, Lambda aliases, container image tags, AWS Amplify branches, AWS Copilot environments)
- 3.3.4 Implement and deploy infrastructure as code (IaC) templates (for example, AWS SAM templates, AWS CloudFormation templates)
- 3.3.5 Manage environments in individual AWS services (for example, differentiating between development, test, and production in API Gateway)
- 3.3.6 Use Amazon Q Developer to generate automated tests

### 3.4 Deploy code by using AWS Continuous Integration and Continuous Delivery (CI/CD) services
- 3.4.1 Describe Lambda deployment packaging options
- 3.4.2 Describe API Gateway stages and custom domains
- 3.4.3 Update existing IaC templates (for example, AWS SAM templates, CloudFormation templates)
- 3.4.4 Manage application environments by using AWS services
- 3.4.5 Deploy an application version by using deployment strategies
- 3.4.6 Commit code to a repository to invoke build, test, and deployment actions
- 3.4.7 Use orchestrated workflows to deploy code to different environments
- 3.4.8 Perform application rollbacks by using existing deployment strategies
- 3.4.9 Use labels and branches for version and release management
- 3.4.10 Use existing runtime configurations to create dynamic deployments (for example, using staging variables from API Gateway in Lambda functions)
- 3.4.11 Configure deployment strategies (for example, blue/green, canary, rolling) for application releases

## Domain 4: Troubleshooting and Optimization

### 4.1 Assist in a root cause analysis
- 4.1.1 Debug code to identify defects
- 4.1.2 Interpret application metrics, logs, and traces
- 4.1.3 Query logs to find relevant data
- 4.1.4 Implement custom metrics (for example, Amazon CloudWatch embedded metric format [EMF])
- 4.1.5 Review application health by using dashboards and insights
- 4.1.6 Troubleshoot deployment failures by using service output logs
- 4.1.7 Debug service integration issues in applications

### 4.2 Instrument code for observability
- 4.2.1 Describe differences between logging, monitoring, and observability
- 4.2.2 Implement an effective logging strategy to record application behavior and state
- 4.2.3 Implement code that emits custom metrics
- 4.2.4 Add annotations for tracing services
- 4.2.5 Implement notification alerts for specific actions (for example, notifications about quota limits or deployment completions)
- 4.2.6 Implement tracing by using AWS services and tools
- 4.2.7 Implement structured logging for application events and user actions
- 4.2.8 Configure application health checks and readiness probes

### 4.3 Optimize applications by using AWS services and features
- 4.3.1 Define concurrency
- 4.3.2 Profile application performance
- 4.3.3 Determine minimum memory and compute power for an application
- 4.3.4 Use subscription filter policies to optimize messaging
- 4.3.5 Cache content based on request headers
- 4.3.6 Implement application-level caching to improve performance
- 4.3.7 Optimize application resource usage
- 4.3.8 Analyze application performance issues
- 4.3.9 Use application logs to identify performance bottlenecks

## Techniques & products

- **Analytics & integration:** Amazon Athena, Amazon Kinesis, Amazon OpenSearch Service, AWS AppSync, Amazon EventBridge, Amazon SNS, Amazon SQS, AWS Step Functions
- **Compute & containers:** Amazon EC2, AWS Elastic Beanstalk, AWS Lambda, Amazon ECR, Amazon ECS, Amazon EKS
- **Database:** Amazon Aurora, Amazon DynamoDB, Amazon ElastiCache, Amazon RDS
- **Developer tools:** AWS Amplify, AWS CloudShell, AWS CodeArtifact, AWS CodeBuild, AWS CodeDeploy, AWS CodePipeline, AWS X-Ray, Amazon Q Developer
- **Management & governance:** AWS AppConfig, AWS CDK, AWS CloudFormation, AWS CloudTrail, Amazon CloudWatch, AWS CLI, AWS Systems Manager
- **Networking:** Amazon API Gateway, Amazon CloudFront, Elastic Load Balancing, Amazon Route 53, Amazon VPC
- **Security:** Amazon Cognito, AWS IAM, AWS KMS, AWS Secrets Manager, AWS STS, AWS WAF
- **Storage:** Amazon EBS, Amazon EFS, Amazon S3
- **Concepts:** Event-driven architecture, Microservices, Monolithic architecture, Choreography, Orchestration, Fanout patterns, Stateful/Stateless applications, Tightly/Loosely coupled components, Synchronous/Asynchronous patterns, Fault-tolerant applications, Resilient applications, APIs, Unit testing, Messaging services, Streaming data, Retry logic, Circuit breakers, Error handling patterns, VPCs, Lambda environment variables, Lambda layers, Lambda triggers, Lambda destinations, Dead-letter queues, High-cardinality partition keys, Database consistency models, Query and scan operations, DynamoDB indexing, Data serialization/deserialization, Data caching, Identity providers, Federated access, Bearer tokens, Programmatic access, IAM roles, IAM principals, Fine-grained access control, Cross-service authentication, Encryption at rest, Encryption in transit, Certificate management, AWS Private CA, Client-side encryption, Server-side encryption, Encryption keys, SSH keys, Key rotation, Data classification (PII, PHI), Secret management services, Data sanitization, Data masking, Multi-tenant applications, Code repositories, Infrastructure as Code (IaC), AWS SAM templates, CloudFormation templates, CI/CD pipelines, Lambda deployment packaging, API Gateway stages, Custom domains, Deployment strategies (blue/green, canary, rolling), Application rollbacks, Version and release management, Root cause analysis, Debugging, Application metrics, Logs, Traces, CloudWatch embedded metric format (EMF), Observability, Logging strategy, Tracing services, Notification alerts, Health checks, Readiness probes, Concurrency, Application performance profiling, Resource optimization
