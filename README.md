# Azure Authentication Demo

A complete authentication solution demonstrating Azure Entra ID integration with a React frontend and Java Spring Boot backend, perfect for enterprise customer onboarding scenarios.

## Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   React SPA     │    │  Spring Boot    │    │   Azure Entra   │
│   Frontend      │────│    Backend      │────│      ID         │
│  (Port 3000)    │    │  (Port 8080)    │    │                 │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## Features

- **Secure Authentication**: Enterprise-grade security with Azure Entra ID
- **Customer Onboarding**: Multi-step onboarding process with form validation
- **Protected Routes**: Role-based access control
- **Modern UI**: Material-UI components with responsive design
- **RESTful API**: Spring Boot backend with JWT validation
- **Real-time Data**: Dashboard with customer metrics

## Prerequisites

- Node.js 16+ and npm
- Java 17+
- Maven 3.6+
- Azure subscription with Entra ID tenant
- Git

## Azure Entra ID Setup

### 1. Register Frontend Application (SPA)

1. Go to the [Azure Portal](https://portal.azure.com)
2. Navigate to **Azure Active Directory** > **App registrations**
3. Click **New registration**
4. Configure:
   - **Name**: `azure-auth-demo-frontend`
   - **Supported account types**: Accounts in this organizational directory only
   - **Redirect URI**: Single-page application (SPA) - `http://localhost:3000`
5. Click **Register**
6. Note down:
   - **Application (client) ID**: `<your-frontend-client-id>`
   - **Directory (tenant) ID**: `<your-tenant-id>`

### 2. Register Backend Application (Web API)

1. In **App registrations**, click **New registration**
2. Configure:
   - **Name**: `azure-auth-demo-backend`
   - **Supported account types**: Accounts in this organizational directory only
   - **Redirect URI**: Leave blank
3. Click **Register**
4. Note down:
   - **Application (client) ID**: `<your-backend-client-id>`
   - **Directory (tenant) ID**: `<your-tenant-id>`
5. Go to **Certificates & secrets** > **New client secret**
6. Create a secret and note down the **Value**: `<your-backend-client-secret>`
7. Go to **Expose an API**:
   - Set **Application ID URI**: `api://{backend-client-id}`
   - Add a scope: `access_as_user`
8. Go to **API permissions**:
   - Add **Microsoft Graph** > **User.Read** (delegated)

### 3. Configure Frontend App Permissions

1. Go to your frontend app registration
2. Navigate to **API permissions**
3. Add permissions:
   - **Microsoft Graph** > **User.Read** (delegated)
   - **Your backend API** > **access_as_user** (delegated)
4. Click **Grant admin consent**

## Installation & Setup

### 1. Clone and Setup Frontend

```bash
cd frontend
npm install

# Copy environment file
cp .env.example .env

# Edit .env with your Azure app registration details:
REACT_APP_CLIENT_ID=your-frontend-client-id
REACT_APP_AUTHORITY=https://login.microsoftonline.com/your-tenant-id
REACT_APP_REDIRECT_URI=http://localhost:3000
REACT_APP_API_BASE_URL=http://localhost:8080/api
```

### 2. Setup Backend

```bash
cd backend

# Copy environment file
cp src/main/resources/application.properties.example src/main/resources/application-local.properties

# Edit application-local.properties with your Azure details:
AZURE_TENANT_ID=your-tenant-id
AZURE_CLIENT_ID=your-backend-client-id
AZURE_CLIENT_SECRET=your-backend-client-secret
AZURE_APP_ID_URI=api://your-backend-client-id
```

## Running the Application

### 1. Start Backend

```bash
cd backend
# Use Maven wrapper (no Maven installation required)
./mvnw.cmd spring-boot:run

# OR if you have Maven installed:
# mvn spring-boot:run
```

The backend will be available at `http://localhost:8080`

### 2. Start Frontend

```bash
cd frontend
npm start
```

The frontend will be available at `http://localhost:3000`

## Usage

1. Open `http://localhost:3000` in your browser
2. Click **Sign In** to authenticate with Azure Entra ID
3. Complete the authentication flow
4. Navigate through the demo features:
   - **Profile**: View your Azure AD profile information
   - **Onboarding**: Complete the customer onboarding flow
   - **Dashboard**: View customer metrics and data

## API Endpoints

### Public Endpoints
- `GET /api/public/health` - Health check

### Protected Endpoints (Requires Authentication)
- `GET /api/user/profile` - Get current user profile
- `GET /api/customers` - Get all customers
- `POST /api/customers/onboard` - Onboard new customer
- `GET /api/dashboard` - Get dashboard data

## Security Features

- **JWT Token Validation**: Backend validates Azure Entra ID tokens
- **CORS Configuration**: Proper cross-origin resource sharing setup
- **Role-Based Access**: Different access levels based on Azure AD roles
- **Secure Headers**: Security headers configured
- **HTTPS Ready**: Production-ready security configuration

## Troubleshooting

### Common Issues

1. **Authentication fails**: 
   - Verify client IDs and tenant ID are correct
   - Check that redirect URI matches exactly
   - Ensure admin consent is granted

2. **API calls fail**:
   - Verify backend client secret is correct
   - Check that scopes are properly configured
   - Ensure CORS is configured correctly

3. **Token validation errors**:
   - Verify the issuer URI is correct
   - Check that the audience matches your client ID

### Debug Mode

Enable debug logging in the backend:
```properties
logging.level.com.azure.demo=DEBUG
logging.level.org.springframework.security=DEBUG
```

## Deployment Considerations

For production deployment:

1. **Environment Variables**: Use environment variables instead of hardcoded values
2. **HTTPS**: Enable HTTPS for both frontend and backend
3. **Database**: Replace H2 with a production database (PostgreSQL, SQL Server)
4. **Secrets Management**: Use Azure Key Vault for storing secrets
5. **Monitoring**: Add Application Insights for monitoring and logging

## Technologies Used

### Frontend
- React 18
- Material-UI (MUI)
- Microsoft Authentication Library (MSAL)
- Axios for API calls
- React Router for navigation

### Backend
- Spring Boot 3.2
- Spring Security 6
- Spring Cloud Azure
- H2 Database (for demo)
- Maven

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request
