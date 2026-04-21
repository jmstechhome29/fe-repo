@Library('shlib-fe@main') _

frontendPipeline(
    appName:      'interview-ui',
    registry:     env.ECR_REGISTRY ?: '123456789012.dkr.ecr.ap-south-1.amazonaws.com',
    sonarProject: 'interview_ui',
    nexusUrl:     env.NEXUS_URL,
    gitopsRepo:   env.GITOPS_REPO ?: 'git@github.com:example/gitops-repo.git',
    awsRegion:    env.AWS_REGION ?: 'ap-south-1',
    helmValuesFile: 'helm/interview-platform/values-ui.yaml'
)
