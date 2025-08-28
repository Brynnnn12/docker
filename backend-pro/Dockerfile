# Use the official Node.js LTS Alpine image for smaller size and security
FROM node:18-alpine


# Set working directory
WORKDIR /app

# Copy package files first for better layer caching
COPY package*.json ./


RUN npm install

# Copy application code
COPY . .


# Expose port
EXPOSE 8000


# Start the application
CMD ["nodemon", "app.js"]