# AWS Certified Data Engineer - Associate (DEA-C01): Exam Topics

Sumber: official study guide (dari pengguna) + bobot domain dari exam guide resmi AWS
(https://docs.aws.amazon.com/aws-certification/latest/data-engineer-associate-01/data-engineer-associate-01.html).

| Domain | Bobot |
|---|---|
| 1. Data Ingestion and Transformation | 34% |
| 2. Data Store Management | 26% |
| 3. Data Operations and Support | 22% |
| 4. Data Security and Governance | 18% |

## Domain 1: Data Ingestion and Transformation

### 1.1 Perform data ingestion
- 1.1.1 Read data from streaming sources (for example, Amazon Kinesis, Amazon Managed Streaming for Apache Kafka [Amazon MSK], Amazon DynamoDB Streams, AWS DMS, AWS Glue, Amazon Redshift).
- 1.1.2 Read data from batch sources (for example, Amazon S3, AWS Glue, Amazon EMR, AWS DMS, Amazon Redshift, AWS Lambda, Amazon AppFlow).
- 1.1.3 Implement appropriate configuration options for batch ingestion.
- 1.1.4 Consume data APIs.
- 1.1.5 Set up schedulers by using Amazon EventBridge, Apache Airflow, or time-based schedules for jobs and crawlers.
- 1.1.6 Set up event triggers (for example, Amazon S3 Event Notifications, EventBridge).
- 1.1.7 Call a Lambda function from Kinesis.
- 1.1.8 Create allowlists for IP addresses to allow connections to data sources.
- 1.1.9 Implement throttling and overcoming rate limits (for example, DynamoDB, Amazon RDS, Kinesis).
- 1.1.10 Manage fan-in and fan-out for streaming data distribution.
- 1.1.11 Describe replayability of data ingestion pipelines.
- 1.1.12 Define stateful and stateless data transactions.

### 1.2 Transform and process data
- 1.2.1 Optimize container usage for performance needs (for example, Amazon EKS, Amazon ECS).
- 1.2.2 Connect to different data sources (for example, Java Database Connectivity [JDBC], Open Database Connectivity [ODBC]).
- 1.2.3 Integrate data from multiple sources.
- 1.2.4 Optimize costs while processing data.
- 1.2.5 Implement data transformation services based on requirements (for example, Amazon EMR, AWS Glue, Lambda, Amazon Redshift).
- 1.2.6 Transform data between formats (for example, from .csv to Apache Parquet).
- 1.2.7 Troubleshoot and debug common transformation failures and performance issues.
- 1.2.8 Create data APIs to make data available to other systems by using AWS services.
- 1.2.9 Define volume, velocity, and variety of data (for example, structured data, unstructured data).
- 1.2.10 Integrate large language models (LLMs) for data processing.

### 1.3 Orchestrate data pipelines
- 1.3.1 Use orchestration services to build workflows for data ETL pipelines (for example, Lambda, EventBridge, Amazon Managed Workflows for Apache Airflow [Amazon MWAA], AWS Step Functions, AWS Glue workflows).
- 1.3.2 Build data pipelines for performance, availability, scalability, resiliency, and fault tolerance.
- 1.3.3 Implement and maintain serverless workflows.
- 1.3.4 Use notification services to send alerts (for example, Amazon SNS, Amazon SQS).

### 1.4 Apply programming concepts
- 1.4.1 Optimize code to reduce runtime for data ingestion and transformation.
- 1.4.2 Configure Lambda functions to meet concurrency and performance needs.
- 1.4.3 Use programming languages and frameworks for data engineering (for example, Python, SQL, Scala, R, Java, Bash, PowerShell).
- 1.4.4 Use software engineering best practices for data engineering (for example, version control, testing, logging, monitoring).
- 1.4.5 Use Infrastructure as Code (IaC) to deploy data engineering solutions.
- 1.4.6 Use AWS SAM to package and deploy serverless data pipelines (for example, Lambda functions, Step Functions, DynamoDB tables).
- 1.4.7 Use and mount storage volumes from within Lambda functions.
- 1.4.8 Use infrastructure as code (IaC) for repeatable resource deployment (for example, AWS CloudFormation and AWS CDK).
- 1.4.9 Describe continuous integration and continuous delivery (CI/CD) (implementation, testing, and deployment of data pipelines).
- 1.4.10 Define distributed computing.
- 1.4.11 Describe data structures and algorithms (for example, graph data structures and tree data structures).

## Domain 2: Data Store Management

### 2.1 Choose a data store
- 2.1.1 Implement the appropriate storage services for specific cost and performance requirements (for example, Amazon Redshift, Amazon EMR, AWS Lake Formation, Amazon RDS, Amazon DynamoDB, Amazon Kinesis Data Streams, Amazon MSK).
- 2.1.2 Configure the appropriate storage services for specific access patterns and requirements (for example, Amazon Redshift, Amazon EMR, Lake Formation, Amazon RDS, DynamoDB).
- 2.1.3 Apply storage services to appropriate use cases (for example, using indexing algorithms like Hierarchical Navigable Small Worlds [HNSW] with Amazon Aurora PostgreSQL and using Amazon MemoryDB for fast key/value pair access).
- 2.1.4 Integrate migration tools into data processing systems (for example, AWS Transfer Family).
- 2.1.5 Implement data migration or remote access methods (for example, Amazon Redshift federated queries, Amazon Redshift materialized views, Amazon Redshift Spectrum).
- 2.1.6 Manage locks to prevent access to data (for example, Amazon Redshift, Amazon RDS).
- 2.1.7 Manage open table formats (for example Apache Iceberg).
- 2.1.8 Describe vector index types (for example, HNSW, IVF).

### 2.2 Understand data cataloging systems
- 2.2.1 Use data catalogs to consume data from the data's source.
- 2.2.2 Build and reference a technical data catalog (for example, AWS Glue Data Catalog, Apache Hive metastore).
- 2.2.3 Discover schemas and use AWS Glue crawlers to populate data catalogs.
- 2.2.4 Synchronize partitions with a data catalog.
- 2.2.5 Create new source or target connections for cataloging (for example, AWS Glue).
- 2.2.6 Create and manage business data catalogs (for example, Amazon SageMaker Catalog).

### 2.3 Manage the lifecycle of data
- 2.3.1 Perform load and unload operations to move data between Amazon S3 and Amazon Redshift.
- 2.3.2 Manage S3 Lifecycle policies to change the storage tier of S3 data.
- 2.3.3 Expire data when it reaches a specific age by using S3 Lifecycle policies.
- 2.3.4 Manage S3 versioning and DynamoDB TTL.
- 2.3.5 Delete data to meet business and legal requirements.
- 2.3.6 Protect data with appropriate resiliency and availability.

### 2.4 Design data models and schema evolution
- 2.4.1 Design schemas for Amazon Redshift, DynamoDB, and Lake Formation.
- 2.4.2 Address changes to the characteristics of data.
- 2.4.3 Perform schema conversion (for example, by using AWS SCT and AWS DMS Schema Conversion).
- 2.4.4 Establish data lineage by using AWS tools (for example, Amazon SageMaker ML Lineage Tracking and Amazon SageMaker Catalog).
- 2.4.5 Describe best practices for indexing, partitioning strategies, compression, and other data optimization techniques.
- 2.4.6 Describe vectorization concepts (for example, Amazon Bedrock knowledge base).

## Domain 3: Data Operations and Support

### 3.1 Automate data processing by using AWS services
- 3.1.1 Orchestrate data pipelines (for example, Amazon MWAA, AWS Step Functions).
- 3.1.2 Troubleshoot Amazon managed workflows.
- 3.1.3 Call SDKs to access Amazon features from code.
- 3.1.4 Use the features of AWS services to process data (for example, Amazon EMR, Amazon Redshift, AWS Glue).
- 3.1.5 Consume and maintain data APIs.
- 3.1.6 Prepare data for transformation (for example, AWS Glue DataBrew and Amazon SageMaker Unified Studio).
- 3.1.7 Query data (for example, Amazon Athena).
- 3.1.8 Use AWS Lambda to automate data processing.
- 3.1.9 Manage events and schedulers (for example, Amazon EventBridge).

### 3.2 Analyze data by using AWS services
- 3.2.1 Visualize data by using AWS services and tools (for example, DataBrew, Amazon QuickSight).
- 3.2.2 Verify and clean data (for example, Lambda, Athena, QuickSight, Jupyter Notebooks, Amazon SageMaker Data Wrangler).
- 3.2.3 Use SQL in Amazon Redshift and Athena to query data or to create views.
- 3.2.4 Use Athena notebooks that use Apache Spark to explore data.
- 3.2.5 Describe tradeoffs between provisioned services and serverless services.
- 3.2.6 Define data aggregation, rolling average, grouping, and pivoting.

### 3.3 Maintain and monitor data pipelines
- 3.3.1 Extract logs for audits.
- 3.3.2 Deploy logging and monitoring solutions to facilitate auditing and traceability.
- 3.3.3 Use notifications during monitoring to send alerts.
- 3.3.4 Troubleshoot performance issues.
- 3.3.5 Use AWS CloudTrail to track API calls.
- 3.3.6 Troubleshoot and maintain pipelines (for example, AWS Glue, Amazon EMR).
- 3.3.7 Use Amazon CloudWatch Logs to log application data (with a focus on configuration and automation).
- 3.3.8 Analyze logs with AWS services (for example, Athena, Amazon EMR, Amazon OpenSearch Service, CloudWatch Logs Insights, big data application logs).

### 3.4 Ensure data quality
- 3.4.1 Run data quality checks while processing the data (for example, checking for empty fields).
- 3.4.2 Define data quality rules (for example, DataBrew).
- 3.4.3 Investigate data consistency (for example, DataBrew).
- 3.4.4 Describe data sampling techniques.
- 3.4.5 Implement data skew mechanisms.

## Domain 4: Data Security and Governance

### 4.1 Apply authentication mechanisms
- 4.1.1 Update VPC security groups.
- 4.1.2 Create and update IAM groups, roles, endpoints, and services.
- 4.1.3 Create and rotate credentials for password management (for example, AWS Secrets Manager).
- 4.1.4 Set up IAM roles for access (for example, AWS Lambda, Amazon API Gateway, AWS CLI, AWS CloudFormation).
- 4.1.5 Apply IAM policies to roles, endpoints, and services (for example, S3 Access Points, AWS PrivateLink).
- 4.1.6 Describe the differences between managed services and unmanaged services.
- 4.1.7 Use domain, domain units, and projects for SageMaker Unified Studio.

### 4.2 Apply authorization mechanisms
- 4.2.1 Create custom IAM policies when a managed policy does not meet the needs.
- 4.2.2 Store application and database credentials (for example, Secrets Manager, AWS Systems Manager Parameter Store).
- 4.2.3 Provide database users, groups, and roles access and authority in a database (for example, for Amazon Redshift).
- 4.2.4 Manage permissions through AWS Lake Formation (for Amazon Redshift, Amazon EMR, Amazon Athena, and Amazon S3).
- 4.2.5 Apply authorization methods that address business needs (role-based, tag-based, and attribute-based).
- 4.2.6 Construct custom policies that meet the principle of least privilege.

### 4.3 Ensure data encryption and masking
- 4.3.1 Apply data masking and anonymization according to compliance laws or company policies.
- 4.3.2 Use encryption keys to encrypt or decrypt data (for example, AWS KMS).
- 4.3.3 Configure encryption across AWS account boundaries.
- 4.3.4 Enable encryption in transit or before transit for data.

### 4.4 Prepare logs for audit
- 4.4.1 Use AWS CloudTrail to track API calls.
- 4.4.2 Use Amazon CloudWatch Logs to store application logs.
- 4.4.3 Use AWS CloudTrail Lake for centralized logging queries.
- 4.4.4 Analyze logs by using AWS services (for example, Athena, CloudWatch Logs Insights, Amazon OpenSearch Service).
- 4.4.5 Integrate various AWS services to perform logging (for example, Amazon EMR in cases of large volumes of log data).

### 4.5 Understand data privacy and governance
- 4.5.1 Grant permissions for data sharing (for example, data sharing for Amazon Redshift).
- 4.5.2 Implement PII identification (for example, Amazon Macie with Lake Formation).
- 4.5.3 Implement data privacy strategies to prevent backups or replications of data to disallowed AWS Regions.
- 4.5.4 Viewing configuration changes that have occurred in an account (for example, AWS Config).
- 4.5.5 Maintain data sovereignty.
- 4.5.6 Manage data access through Amazon SageMaker Catalog projects.
- 4.5.7 Describe governance data framework and data sharing patterns.

## Techniques & products

- **Analytics:** Amazon Athena (termasuk Athena for Apache Spark), Amazon EMR (EC2, EMR on EKS, EMR Serverless), AWS Glue (termasuk Glue Data Quality, Glue Schema Registry, Flex execution G.1X/G.2X; Glue for Ray tidak menerima pelanggan baru), AWS Glue DataBrew, AWS Lake Formation (Governed Tables sudah dihentikan Des 2024; gunakan Apache Iceberg / S3 Tables), Amazon Data Firehose (dulu Amazon Kinesis Data Firehose; batas 1.000 KiB/record, tujuan Snowflake sunset), Amazon Kinesis Data Streams (batas 10 MiB/record, Provisioned / On-Demand Standard / On-Demand Advantage), Amazon Managed Service for Apache Flink (menggantikan Kinesis Data Analytics for SQL yang dihentikan Jan 2026), Amazon MSK (termasuk MSK Serverless & MSK Connect), Amazon OpenSearch Service, Amazon QuickSight (kini bagian dari AWS Quick / Quick Sight), Amazon SageMaker AI
- **Application integration:** Amazon AppFlow, Amazon EventBridge (termasuk EventBridge Scheduler), Amazon MWAA, Amazon SNS, Amazon SQS, AWS Step Functions (Standard, Express, Distributed Map)
- **Cost management:** AWS Budgets, AWS Cost Explorer
- **Compute & containers:** AWS Batch, Amazon EC2, AWS Lambda (timeout standar hingga 30 menit / 1.800 dtk, hingga 90 menit dengan Lambda Managed Instances), AWS SAM, Amazon ECR, Amazon ECS (termasuk Fargate), Amazon EKS
- **Database:** Amazon DocumentDB (with MongoDB compatibility), Amazon DynamoDB (termasuk Streams, TTL, PITR 1-35 hari), Amazon Keyspaces (for Apache Cassandra), Amazon MemoryDB (kompatibel Valkey dan Redis OSS), Amazon Neptune, Amazon RDS, Amazon Aurora (termasuk pgvector HNSW/IVFFlat & Zero-ETL), Amazon Redshift (termasuk Serverless, Zero-ETL, Spectrum, Federated Queries, Data Sharing, Data API, Lambda UDF; Python UDF berakhir 30 Jun 2026)
- **Developer tools:** AWS CLI, AWS CloudFormation, AWS CDK, AWS CodeBuild, AWS CodeDeploy, AWS CodePipeline
- **AI & front-end:** Amazon Q, Amazon API Gateway, Amazon Bedrock (termasuk Batch Inference & Bedrock Knowledge Bases), Amazon Kendra (tidak menerima pelanggan baru)
- **Management and governance:** AWS CloudTrail (CloudTrail Lake tidak menerima pelanggan baru; gunakan organization trail ke S3 + Athena), Amazon CloudWatch, Amazon CloudWatch Logs (termasuk Logs Insights), AWS Config, Amazon Managed Grafana, AWS Systems Manager (Parameter Store), AWS Well-Architected Tool (Data Analytics Lens), AWS Organizations (SCPs), AWS Resource Access Manager (AWS RAM)
- **Migration and transfer:** AWS Data Exchange (sunset 28 Feb 2028), AWS Application Discovery Service (tidak menerima pelanggan baru), AWS Application Migration Service (MGN), AWS DMS (termasuk DMS Schema Conversion), AWS DataSync, AWS Snow Family (sudah dihentikan Nov 2025), AWS Transfer Family, AWS Schema Conversion Tool (AWS SCT)
- **Networking:** Amazon CloudFront, AWS PrivateLink, Amazon Route 53, Amazon VPC
- **Security:** AWS IAM, AWS KMS (customer managed KMS keys), Amazon Macie, AWS Secrets Manager (termasuk managed rotation & rotasi Lambda), AWS Shield, AWS WAF
- **Storage:** AWS Backup (termasuk Vault Lock Compliance), Amazon EBS (gp3/io2/st1), Amazon EFS, Amazon S3 (termasuk S3 Access Points & Bucket Keys), Amazon S3 Tables (managed Apache Iceberg), Amazon S3 Vectors, Amazon S3 Glacier
- **SageMaker data tools:** Amazon SageMaker Lakehouse Architecture, Amazon SageMaker ML Lineage Tracking, Amazon SageMaker Data Wrangler, Amazon SageMaker Unified Studio (Domain, Domain Units, Projects), Amazon SageMaker Catalog
- **Open source & concepts:** Apache Airflow, Apache Hive metastore, Apache Iceberg, Apache Spark, JDBC, ODBC, Jupyter Notebooks, Python, SQL, Scala, R, Java, Bash, PowerShell, Git commands, Infrastructure as Code (IaC), CI/CD, Distributed computing, Data skew (salting, Spark AQE), Data sampling (Random, Stratified, Systematic, Reservoir), Graph data structures, Tree data structures, Hierarchical Navigable Small Worlds (HNSW), Inverted File Index (IVF/IVFFlat), PII identification & masking, Data sovereignty, ETL pipelines, Data APIs, Large Language Models (LLMs), Vectorization concepts
