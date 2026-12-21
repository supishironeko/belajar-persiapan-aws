# AWS Certified CloudOps Engineer - Associate (SOA-C03): Exam Topics

Sumber: official study guide (dari pengguna) + bobot domain dari exam guide resmi AWS
(https://docs.aws.amazon.com/aws-certification/latest/sysops-administrator-associate-03/sysops-administrator-associate-03.html).

| Domain | Bobot |
|---|---|
| 1. Monitoring, Logging, Analysis, Remediation, and Performance Optimization | 22% |
| 2. Reliability and Business Continuity | 22% |
| 3. Deployment, Provisioning, and Automation | 22% |
| 4. Security and Compliance | 16% |
| 5. Networking and Content Delivery | 18% |

## Domain 1: Monitoring, Logging, Analysis, Remediation, and Performance Optimization

### 1.1 Implement metrics, alarms, and filters by using AWS monitoring and logging services
- 1.1.1 Use AWS services (for example, Amazon CloudWatch, AWS CloudTrail, Amazon Managed Service for Prometheus) to configure monitoring and logging for workloads (for example, serverless, compute, AI).
- 1.1.2 Configure and manage the CloudWatch agent to collect metrics and logs from EC2 instances, Amazon ECS clusters, or Amazon EKS clusters.
- 1.1.3 Configure, identify, and troubleshoot CloudWatch alarms that can invoke AWS services directly or through Amazon EventBridge (for example, by creating composite alarms and identifying their invokable actions).
- 1.1.4 Create, implement, and manage customizable and shareable CloudWatch dashboards that display metrics and alarms for AWS resources across multiple accounts and AWS Regions.
- 1.1.5 Configure AWS services to send notifications to Amazon SNS and to invoke alarms that send notifications to Amazon SNS.

### 1.2 Identify and remediate issues by using monitoring and availability metrics
- 1.2.1 Analyze performance metrics and automate remediation strategies by using AWS services and functionality (for example, CloudWatch, Lambda, AWS Systems Manager, CloudTrail, Kiro, AWS DevOps Agent).
- 1.2.2 Use EventBridge to route, enrich, and deliver events, and troubleshoot any issues with event bus rules.
- 1.2.3 Create or run custom and predefined Systems Manager Automation runbooks (for example, by using AWS SDKs or custom scripts) to automate tasks and streamline processes on AWS.

### 1.3 Implement performance optimization strategies for compute, storage, and database resources
- 1.3.1 Optimize compute resources and remediate performance problems by using performance metrics, resource tags, and AWS tools.
- 1.3.2 Analyze Amazon EBS performance metrics, troubleshoot issues, and optimize volume types to improve performance and reduce cost.
- 1.3.3 Implement and optimize S3 performance strategies (for example, AWS DataSync, S3 Transfer Acceleration, multipart uploads, S3 Lifecycle policies) to enhance data transfer, storage efficiency, and access patterns.
- 1.3.4 Evaluate and select shared storage solutions (for example, Amazon EFS, Amazon FSx, Amazon S3 Files), and optimize the solutions (for example, EFS lifecycle policies) for specific use cases and requirements.
- 1.3.5 Monitor Amazon RDS metrics (for example, Amazon RDS Performance Insights, CloudWatch alarms) and modify configurations to increase performance efficiency (for example, Performance Insights proactive recommendations, RDS Proxy).
- 1.3.6 Implement, monitor, and optimize EC2 instances and their associated storage and networking capabilities (for example, EC2 placement groups).

## Domain 2: Reliability and Business Continuity

### 2.1 Implement scalability and elasticity
- 2.1.1 Configure and manage scaling mechanisms in compute environments.
- 2.1.2 Implement caching by using AWS services to enhance dynamic scalability (for example, Amazon CloudFront, Amazon ElastiCache).
- 2.1.3 Configure and manage scaling in AWS managed databases (for example, Amazon RDS, DynamoDB).

### 2.2 Implement highly available and resilient environments
- 2.2.1 Configure and troubleshoot Elastic Load Balancing (ELB) and Amazon Route 53 health checks.
- 2.2.2 Configure fault-tolerant systems (for example, Multi-AZ deployments).

### 2.3 Implement backup and restore strategies
- 2.3.1 Automate snapshots and backups for AWS resources (for example, EC2 instances, RDS DB instances, EBS volumes, S3 buckets, DynamoDB tables) by using AWS services (for example, AWS Backup).
- 2.3.2 Use various methods to restore databases (for example, point-in-time restore) to meet recovery time objective (RTO), recovery point objective (RPO), and cost requirements.
- 2.3.3 Implement versioning for storage services (for example, Amazon S3, Amazon FSx).
- 2.3.4 Follow disaster recovery procedures and best practices (for example, backup and restore, pilot light, warm standby, active/active).

## Domain 3: Deployment, Provisioning, and Automation

### 3.1 Provision and maintain cloud resources
- 3.1.1 Create and manage AMIs and container images (for example, EC2 Image Builder).
- 3.1.2 Create and manage AWS resources by using CloudFormation and the AWS CDK.
- 3.1.3 Identify and remediate deployment issues (for example, subnet sizing issues, CloudFormation errors, permissions issues).
- 3.1.4 Provision and share resources across multiple Regions and accounts (for example, AWS Resource Access Manager [AWS RAM], CloudFormation StackSets).
- 3.1.5 Implement deployment strategies and services.
- 3.1.6 Use and manage third-party tools to automate resource deployment (for example, Terraform, Git).

### 3.2 Automate the management of existing resources
- 3.2.1 Use AWS services to automate operational processes (for example, Systems Manager).
- 3.2.2 Implement event-driven automation by using AWS services and features (for example, Lambda, S3 Event Notifications, EventBridge, AWS DevOps Agent).

## Domain 4: Security and Compliance

### 4.1 Implement and manage security and compliance tools and policies
- 4.1.1 Implement IAM features (for example, password policies, multi-factor authentication [MFA], roles, federated identity, resource policies, policy conditions).
- 4.1.2 Troubleshoot and audit access issues by using AWS tools (for example, CloudTrail, IAM Access Analyzer, IAM policy simulator).
- 4.1.3 Implement multi-account strategies securely (for example, AWS Organizations, service control policies, IAM Identity Center).
- 4.1.4 Implement remediation based on the results of AWS Trusted Advisor security checks.
- 4.1.5 Enforce compliance requirements and continuous monitoring (for example, Region and service selections, AWS Config conformance packs).

### 4.2 Implement strategies to protect data and infrastructure
- 4.2.1 Implement and enforce a data classification scheme.
- 4.2.2 Implement, configure, and troubleshoot encryption at rest (for example, AWS KMS).
- 4.2.3 Implement, configure, and troubleshoot encryption in transit (for example, AWS Certificate Manager [ACM]).
- 4.2.4 Securely store secrets by using AWS services.
- 4.2.5 Configure reports and remediate findings from AWS services (for example, AWS Security Hub, Amazon GuardDuty, AWS Config, Amazon Inspector, AWS Security Agent).

## Domain 5: Networking and Content Delivery

### 5.1 Implement and optimize networking features and connectivity
- 5.1.1 Configure a VPC (for example, subnets, route tables, network ACLs, security groups, NAT gateways, internet gateway, egress-only internet gateway).
- 5.1.2 Configure private networking connectivity (for example, VPC endpoints, AWS PrivateLink, VPC peering).
- 5.1.3 Audit AWS network protection services (for example, Route 53 Resolver DNS Firewall, AWS WAF, AWS Shield, AWS Network Firewall) in a single account.
- 5.1.4 Optimize the cost of network architectures.

### 5.2 Configure domains, DNS services, and content delivery
- 5.2.1 Configure DNS (for example, Route 53 Resolver).
- 5.2.2 Implement Route 53 routing policies, configurations, and query logging.
- 5.2.3 Configure content and service distribution (for example, CloudFront, AWS Global Accelerator).

### 5.3 Troubleshoot network connectivity issues
- 5.3.1 Troubleshoot VPC configurations (for example, subnets, route tables, network ACLs, security groups, transit gateways, NAT gateways).
- 5.3.2 Collect and interpret networking logs to troubleshoot issues (for example, VPC flow logs, ELB access logs, AWS WAF web ACL logs, CloudFront logs, container logs).
- 5.3.3 Identify and remediate CloudFront caching issues.
- 5.3.4 Identify and troubleshoot hybrid connectivity issues and private connectivity issues.
- 5.3.5 Configure and analyze CloudWatch network monitoring services.

## Techniques & products

- **Monitoring & logging:** Amazon CloudWatch, CloudWatch agent, CloudWatch alarms (termasuk composite alarms), CloudWatch dashboards, AWS CloudTrail, AWS Health Dashboard, Amazon Managed Service for Prometheus, Amazon Managed Grafana, AWS X-Ray, Amazon Bedrock (monitoring workload AI), VPC flow logs, ELB access logs, CloudFront logs, Container logs
- **Notifications & events:** Amazon SNS, AWS User Notifications, Amazon EventBridge, Amazon S3 Event Notifications, Amazon SQS, Amazon SES, AWS Step Functions, Amazon Data Firehose, Amazon Athena
- **Automation & deployment:** AWS Lambda, AWS Systems Manager, Systems Manager Automation runbooks, Systems Manager Maintenance Windows, Amazon EC2 Image Builder, AWS CloudFormation, CloudFormation StackSets, AWS Cloud Development Kit (AWS CDK), AWS CodeDeploy, Terraform, Git, AWS Resource Access Manager (AWS RAM), Kiro, AWS DevOps Agent (kini dikenal sebagai AWS Ops Agent)
- **Compute & containers:** Amazon EC2, EC2 placement groups, Elastic IP addresses, Amazon EC2 Auto Scaling (termasuk lifecycle hooks), AWS Auto Scaling, AWS Compute Optimizer, Amazon ECR, Amazon ECS, Amazon EKS
- **Storage:** Amazon EBS, Amazon S3, Amazon S3 Files, AWS DataSync, S3 Transfer Acceleration, Multipart uploads, S3 Lifecycle policies, Amazon EFS, Amazon FSx, AWS Storage Gateway, AWS Backup
- **Database:** Amazon RDS, Amazon RDS Performance Insights (bermigrasi ke Amazon CloudWatch Database Insights), RDS Proxy, Amazon Aurora, Amazon Aurora Serverless v2, Amazon DynamoDB, Amazon DynamoDB Accelerator (DAX), Amazon ElastiCache, Point-in-time restore, Multi-AZ deployments
- **Reliability:** Elastic Load Balancing (ELB), Amazon Route 53, Amazon Application Recovery Controller (ARC), DR strategies (Backup & Restore, Pilot Light, Warm Standby, Multi-site Active-Active)
- **Security & governance:** AWS IAM, MFA, Federated identity, IAM Access Analyzer, IAM policy simulator, AWS IAM Identity Center, AWS Organizations, Service control policies (SCPs), AWS Control Tower, AWS Trusted Advisor, AWS Config, Data classification scheme, AWS KMS, AWS Certificate Manager (ACM), AWS Secrets Manager, AWS Security Hub, Amazon GuardDuty, Amazon Inspector, Amazon Macie, AWS Security Agent (bagian dari AWS Continuum)
- **Networking:** Amazon VPC, Subnets, Route tables, Network ACLs, Security groups, NAT gateways, Internet gateway, Egress-only internet gateway, Amazon VPC IP Address Manager (IPAM), VPC Endpoints, AWS PrivateLink, VPC peering, AWS Transit Gateway, AWS Site-to-Site VPN, AWS Client VPN, Hybrid connectivity, Private connectivity, VPC Reachability Analyzer, CloudWatch Network Monitor (Network Synthetic Monitor), CloudWatch Network Flow Monitor, CloudWatch Internet Monitor, Route 53 Resolver DNS Firewall, AWS WAF, AWS Shield, AWS Network Firewall, Amazon CloudFront, AWS Global Accelerator
- **Cost:** AWS Cost and Usage Reports, AWS Cost Explorer, Savings Plans
