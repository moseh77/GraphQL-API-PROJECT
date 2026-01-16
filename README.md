# GraphQL Project Management System

A full-stack project management application built with GraphQL, React, Node.js, and MongoDB. This project demonstrates modern web development practices and showcases the power of GraphQL in building efficient, type-safe APIs.

## 🚀 Features

- **GraphQL API**: Efficient data fetching with a single request
- **Real-time Updates**: Subscriptions for live data updates
- **Type Safety**: Strongly-typed schema with GraphQL
- **Modern UI**: Responsive design with React and Material-UI
- **Authentication**: Secure user authentication system
- **Project Management**: CRUD operations for projects and tasks
- **Performance Optimized**: Efficient data loading with GraphQL queries

## 🛠️ Technologies Used

### Frontend
- **React**: Frontend library for building user interfaces
- **Apollo Client**: State management and GraphQL client
- **Material-UI**: UI component library for consistent design
- **React Router**: Client-side routing

### Backend
- **Node.js**: JavaScript runtime environment
- **Express**: Web application framework
- **GraphQL**: Query language for APIs
- **MongoDB**: NoSQL database for flexible data storage
- **Mongoose**: MongoDB object modeling
- **JSON Web Tokens (JWT)**: Secure authentication

## 📁 Project Structure

```
graphql-project/
├── client/                  # React frontend
│   ├── public/             # Static files
│   └── src/
│       ├── components/     # Reusable UI components
│       ├── pages/          # Page components
│       ├── context/        # React context
│       ├── graphql/        # GraphQL queries and mutations
│       └── App.js          # Main application component
│
├── server/                 # Node.js backend
│   ├── config/            # Configuration files
│   ├── models/            # MongoDB models
│   ├── schema/            # GraphQL schema and resolvers
│   └── index.js           # Server entry point
│
└── README.md              # Project documentation
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or later)
- npm or yarn
- MongoDB Atlas account or local MongoDB instance

### Installation

1. **Clone the repository**
   ```bash
   git clone 
   cd graphql-project
   ```

2. **Install server dependencies**
   ```bash
   cd server
   npm install
   ```

3. **Install client dependencies**
   ```bash
   cd ../client
   npm install
   ```

4. **Set up environment variables**
   Create a `.env` file in the server directory:
   ```
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   PORT=5000
   ```

5. **Start the development servers**
   In the server directory:
   ```bash
   npm run dev
   ```
   
   In a new terminal, from the client directory:
   ```bash
   npm start
   ```

6. **Open the application**
   Visit `http://localhost:3000` in your browser

## 🔍 Understanding the Codebase

### GraphQL Schema

```graphql
type Project {
  id: ID!
  name: String!
  description: String
  status: ProjectStatus!
  client: Client!
  tasks: [Task!]!
  createdAt: String!
  updatedAt: String!
}

type Query {
  projects: [Project!]!
  project(id: ID!): Project
  tasks: [Task!]!
  task(id: ID!): Task
}

type Mutation {
  addProject(project: ProjectInput!): Project
  updateProject(id: ID!, updates: ProjectUpdateInput!): Project
  deleteProject(id: ID!): ID
  # ... other mutations
}
```

### Key Concepts Demonstrated

1. **Efficient Data Fetching**
   - GraphQL allows clients to request exactly the data they need
   - Reduces over-fetching and under-fetching of data

2. **Real-time Updates**
   - Implemented using GraphQL subscriptions
   - Clients receive updates when data changes

3. **Type Safety**
   - Strongly-typed schema ensures data consistency
   - Automatic validation of queries and mutations

4. **Performance Optimization**
   - Batching and caching with Apollo Client
   - Optimistic UI updates for better user experience

## 🌐 Real-world Applications

This project demonstrates how GraphQL is used in production environments:

1. **Single Endpoint**
   - All data requests go through a single GraphQL endpoint
   - Reduces the need for multiple REST endpoints

2. **Frontend Flexibility**
   - Frontend teams can request exactly the data they need
   - No backend changes required for new frontend features

3. **Microservices Architecture**
   - GraphQL can act as an API gateway
   - Aggregates data from multiple services

4. **Mobile Applications**
   - Efficient data loading for mobile networks
   - Reduced payload size compared to REST

## 🚀 Deployment

### Heroku Deployment

1. Create a new Heroku app
2. Set up MongoDB Atlas and get connection string
3. Configure environment variables in Heroku
4. Deploy using Git:
   ```bash
   git push heroku main
   ```

### Vercel Deployment (Frontend)

1. Import the client directory to Vercel
2. Set up environment variables
3. Deploy with automatic CI/CD

## 📚 Learning Resources

- [GraphQL Official Documentation](https://graphql.org/)
- [Apollo GraphQL](https://www.apollographql.com/docs/)
- [How to GraphQL](https://www.howtographql.com/)
- [GraphQL Best Practices](https://graphql.org/learn/best-practices/)

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a new branch
3. Make your changes
4. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👏 Acknowledgments

- GraphQL Community
- Apollo Team
- All contributors and open-source maintainers

---


