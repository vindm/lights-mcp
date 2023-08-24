export default {
    region:  import.meta.env.VITE_AWS_REGION||'us-east-1',
    UserPoolId:  import.meta.env.VITE_COGNITO_USER_POOL_ID||'us-east-1_KrQQsr82L',
    ClientId:  import.meta.env.VITE_COGNITO_CLIENT_ID||'4l4g35utn0mcpnoh20d0n69l24',
    cookieStorageConfig: {}
}