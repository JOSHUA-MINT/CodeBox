# Use an official Node.js image
FROM node:20-slim

# Set the working directory inside the container
WORKDIR /app

# Copy package files first to leverage Docker cache
COPY package.json ./
# Install dependencies
RUN npm install

# Copy the rest of the application code
COPY . .

# Expose the port Vite runs on
EXPOSE 5173

# Command to run the application (host flag is needed for Docker)
CMD ["npm", "run", "dev", "--", "--host"]
