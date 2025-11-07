# Use a Node.js base image for building the application
FROM node:22-alpine AS builder

# Set the working directory inside the container
WORKDIR /app

# Copy package.json and package-lock.json (or yarn.lock) to leverage Docker's layer caching
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the application code
COPY . .


# Build the frontend application
RUN npm run build


# Production Stage 
# Use a node.js base image
FROM node:22-alpine

# Run the command to install serve 
RUN npm install -g serve




COPY --from=builder /app/dist ./dist

EXPOSE 3000

CMD ["serve", "-s", "dist", "-l", "3000"]


