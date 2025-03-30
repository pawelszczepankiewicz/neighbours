FROM node:20-alpine

# Set working directory
WORKDIR /app

# Install system dependencies for node-gyp and other build tools
RUN apk add --no-cache python3 make g++ git

# Copy package files first for better caching
COPY package.json package-lock.json ./

# Install dependencies
RUN npm ci

# Copy the rest of the app
COPY . .

# Add debugging to show environment variables are properly loaded
RUN echo "Firebase config check" && \
    echo "API_KEY: $NUXT_PUBLIC_API_KEY" && \
    echo "Runtime config is set with these variables"

# Expose the development server port
EXPOSE 3000
EXPOSE 24678

# Command to run the development server
CMD ["npm", "run", "dev"]