# Haven - Project Rules

## 1. Development Approach
- Work in small steps.
- Explain every change clearly.
- Avoid unnecessary file modifications.
- Test each feature before moving forward.

## 2. API Naming
- Follow REST API conventions.
- Use meaningful endpoint names.
- Use appropriate HTTP methods.

## 3. Data Validation
- Validate incoming user data.
- Return clear error messages.
- Never trust unvalidated input.

## 4. Security
- Never commit passwords or API keys.
- Store sensitive values in environment variables.
- Keep .env out of Git.
- Use .env.example for configuration.