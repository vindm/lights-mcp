<img height="36" src="./public/logo.svg" />

# Superads Front

Welcome to Superads Front, the front-end repository for the Superads project.

## Getting Started

Follow these steps to set up your development environment and start working on Superads Front.

### Setup Development Environment

1. Download and install Vercel CLI by running:

```shell
$ yarn global add vercel
```

2. Run the following command to link a local directory to the `superads-superads-front` Vercel project within the `Superside` scope:

```shell
$ vercel link
```

3. Download Development Environment Variables from the cloud by executing the following command:

```shell
$ vercel env pull .env.development.local
```

4. Install necessary dependencies:

```shell
$ yarn install
```

5. Start the project locally by running:

```shell
$ yarn dev
```

Open https://localhost:3000 to see the started project.

### Testing

#### Unit tests

Run the following command to run unit tests:

```shell
$ yarn test
```

To see coverage, run:

```shell
$ yarn test --coverage
```

To view production coverage report, [go here](https://superside.gitlab.io/superads/superads-front/)

#### E2E tests

1. To run E2E tests locally, you need to create a `packages/playwright/.env` file with the following variables:

```
PREVIEW_URL="http://localhost:3001/"
MAILGUN_API_KEY="" # request it from SRE team
```

2. Run the development server:

```shell
$ yarn dev
```

3. In the new terminal window, run the following command to run E2E tests:

```shell
$ yarn test:e2e
```

### Storybook

Run the following command to start Storybook:

```shell
$ yarn storybook
```

To view production Storybook, [go here](https://ui.superads.ai)

Now you're all set to contribute to Superads Front! 🚀
